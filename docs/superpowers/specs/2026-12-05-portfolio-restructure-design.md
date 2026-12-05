# ポートフォリオ再構成 設計書（2026-12-05）

## 1. 目的と背景
本人の人柄（**挑戦する / 過集中 / 管理が苦手 → 自作で乗り越える / 好奇心**）が、ページを開いた瞬間から伝わるポートフォリオにする。
「管理が苦手」は隠さず弱点として見せ、Quick Diaries・復習クエストなどを自作して向き合ったストーリーで裏付ける。
読み手：学校の講評者・企業の採用担当。

## 2. ゴール / 非ゴール / アンチゴール
- **ゴール**
  - 6ページ構成：Home / Traits / Selected Works / Skills / Activities / Contact
  - 液体のように動くサイドナビ（PC）と下部ナビ（モバイル）
  - 3秒以内に終わるグリッチ・ローディング
  - モザイクのページ遷移
  - 作品カードをその場で全画面パネルに展開するケーススタディ
  - 掲載内容を本人の説明どおりに正す
- **非ゴール**
  - CMS 化
  - 多言語化
  - 新しい作品写真の撮影
  - バックエンドの追加（future-self API は現状のまま）
- **アンチゴール（動いても失敗とみなす）**
  - 「AIを自作している」と誤解される文言
  - 絵文字
  - 3秒を超えるローディング
  - スクロールやページ遷移がカクつく（60fps を割る）
  - reduced-motion 環境で演出が止まらない

## 3. 制約
- Next.js 16.3.8（App Router、破壊的変更あり。実装前に `node_modules/next/dist/docs/` を確認する）
- React 19.2.8、TypeScript、CSS Modules
- GSAP 3.15、lucide-react、vanta + three 0.134
- アイコンはすべて Lucide。文字の矢印（→ ↓）は使わない
- アニメーションは transform / opacity のみ、rAF 駆動、レイアウトシフトなし
- Safari / Chrome の両方で動くこと
- コメントと文言は日本語
- 完了条件：`npm run check`（lint + typecheck + build）が通ること

## 4. 検討したアプローチ（ユーザーの選択）
| 論点 | 候補 | 決定 |
|---|---|---|
| ケーススタディ | 別ページ / モーダル / **その場で全画面に展開するパネル** | その場展開パネル（ユーザー選択） |
| Hero サブコピー | 案A 物語調 / 案B 特性列挙 / **案C 短く強く** | 案C（ユーザー選択） |
| ナビ下段 | 検索・テーマ等 / **GitHub・メール・トップへ** | GitHub・メール・トップへ（ユーザー選択） |
| /lab | 残す / **Web基礎の作品内に移す** | Web基礎のパネル内に埋め込み、/lab は削除（ユーザー選択） |
| モザイク遷移の方式 | React `<ViewTransition>` / **自前オーバーレイ（GSAP）** | 自前オーバーレイ（私の判断） |

自前オーバーレイを選んだ理由：
- Next 16 の `<ViewTransition>` は Safari で挙動が変わると公式 docs に書かれている
- 前後のページ画像をクロスフェードするだけでは、マス目単位の演出が細かく制御できない
- 自前なら、マス目が埋まってから `router.push`、新ページ表示後にマス目が抜ける、という順序を自分で保証できる

## 5. 情報設計（ルート）
| ルート | 中身（既存コンポーネントの流用） |
|---|---|
| `/` | Hero、ExpandSection、About（stats 含む）、ParallaxBand、各ページへの導線 |
| `/traits` | Traits（4特性＋根拠作品へのリンク `/works#<id>`） |
| `/works` | Works＋ケーススタディ展開パネル |
| `/skills` | Skills |
| `/activities` | Activities（企業PJ・授業・学校行事） |
| `/contact` | Contact |

- 共通の `app/layout.tsx` に以下を置く：LiquidNav、GlitchLoader、MosaicTransition、Footer、ScrollProgress
- 既存の `Nav.tsx` と `app/lab/` は削除する
- `components/lab/FutureSelf.tsx` は残し、Works のパネルから使う
- 各ページに `metadata`（title / description）を付ける
- layout の description にある「LLM、マルチモーダル、MLOps」は、実態に合う文言に直す

## 6. コンポーネント設計

### 6.1 LiquidNav（`components/nav/LiquidNav.tsx` ＋ CSS Module）
**PC（769px 以上）**
- 左端に縦長のピル型ナビ
  - 寸法：幅 72px、高さ 85vh、`border-radius: 999px`
  - 見た目：背景 `#041B18`、`backdrop-filter: blur(20px)`
- 初期状態は非表示。左上のメニューボタン（Lucide `Menu`）で開閉する
- 開くときの形成アニメ（GSAP、0.6〜0.9s、spring 系 ease）
  1. 小さな円
  2. 横に伸びる
  3. 縦に伸びる
  4. ナビの形になる
  - 閉じるときは逆順
- 上段：6ページのアイコン（Lucide）
  - Home → `House`
  - Traits → `Sparkles`
  - Works → `LayoutGrid`
  - Skills → `Wrench`
  - Activities → `CalendarDays`
  - Contact → `Mail`
- 下段
  - GitHub → `Github`（外部リンク）
  - メール → `AtSign`（mailto）
  - トップへ → `ArrowUp`
- 発光ブロブ
  - 寸法と色：48px、`#D7FFF3`
  - 指定の3段 box-shadow
- ブロブの動き
  - 目標位置は「ホバー中またはフォーカス中アイコンの中心 Y」。マウス座標には追従しない
  - 移動はスプリング（rAF で速度・減衰を計算）：わずかにオーバーシュートし、慣性が残る
  - 移動中は速度に応じて `scaleX(1.25) scaleY(0.9)` 方向に変形し、到着すると `scale(1)` に戻る
- 選択状態
  - 現在ページのアイコンにブロブが留まる
  - 選択中アイコンは文字色 `#041B18`、背景 `#D7FFF3`
- SVG の gooey フィルタ（feGaussianBlur ＋ feColorMatrix）
  - ブロブとアイコン背景が溶け合うように見せる
  - Safari で filter が重い場合は、ブロブ層だけに適用する

**モバイル（768px 以下）**
- 画面下部に横長ナビ
  - 寸法：高さ 72px、幅 `calc(100% - 20px)`、`border-radius: 999px`
- メニューボタンは使わず常時表示
- 下段の3つは省き、6ページのアイコンだけ並べる
- ブロブは水滴のように横移動する。タップ時のみ動く（ホバーなし）

**共通**
- アクセシビリティ
  - `nav` ＋ `aria-label`
  - 各リンクに `aria-label` と `aria-current="page"`
  - キーボードのフォーカスでもブロブが移動する
- reduced-motion のときはブロブを瞬間移動にし、形成アニメは省略する

### 6.2 GlitchLoader（`components/GlitchLoader.tsx`）
- 初回訪問時だけ表示する（`sessionStorage` で判定）
- 合計 2.4s 以内に終わり、どんな場合でも 3s で強制終了する
- 演出の流れ
  1. 暗転した画面に「MIKOTO NAKAMURA」とロード率（0→100%）を表示
  2. RGB をずらした文字（`text-shadow` の赤 / シアン）が乱れる
  3. 横帯の `clip-path` スライスがずれる
  4. 画面全体が揺れ（`translate` ＋ `skew`）、ブラー（`filter: blur`）がかかる
  5. 最後に一瞬強いグリッチを入れて消える
- ローダーの下でページは描画しておき、表示を遅らせない
- reduced-motion のときは 0.3s のフェードのみにする

### 6.3 MosaicTransition（`components/transition/MosaicTransition.tsx` ＋ `TransitionLink`）
- ページ間リンクは `TransitionLink` を使い、クリックを横取りする
- 演出の流れ（合計 約0.9s）
  1. 画面を 12×8 のマス目で覆う。モバイルでは 6×10
  2. 各マスは `#041B18` を地にする
  3. 中央からの距離に応じて stagger しながら `scale 0→1` で埋まる
  4. 一部のマスには、等幅フォントの 16進数やハッシュ風の文字列を一瞬表示する（技術感の演出）
  5. 全マスが埋まったら `router.push`
  6. 新しいパスを検知したら、逆の順序でマスが抜ける
- 同じページへのリンク、修飾キー付きクリック、外部リンクは素通しにする
- ブラウザの戻る / 進むでは演出しない（既定の挙動のまま）
- reduced-motion のときは演出なしで遷移する

### 6.4 Works ケーススタディパネル（`components/works/CaseStudyPanel.tsx`）
- カードの「Case study」ボタン（Lucide `ArrowUpRight`）でパネルを開く
- 開く動き
  - カードの位置と寸法を測る
  - 固定配置のパネルがその矩形から全画面に広がる（FLIP、GSAP、transform のみ）
- パネルの中身
  - 写真
  - タイトル
  - 課題 / 工夫 / 結果
  - タグ
  - 関連する特性
- 閉じる操作は3つ：閉じるボタン（Lucide `X`）、Esc キー、背景クリック
- フォーカス
  - 開いている間はパネル内にフォーカスを閉じ込める
  - 開いている間は body のスクロールをロックする
  - 閉じたら、開いたときのボタンにフォーカスを戻す
- `web-portfolio` のパネルには FutureSelf デモを埋め込む（future-self API の呼び出し）
- URL ハッシュ `#<id>` が付いたまま `/works` に来たら、該当カードまでスクロールしてハイライトする（Traits ページからの導線用）
- 既存の型エラー（`project.href`）はこの改修で解消する

### 6.5 Hero
- サブコピー：「好奇心で飛び込み、過集中で形にする。苦手な管理からも逃げずに、作って乗り越える。」
- ボタン
  - 「View Works」（`ArrowRight`）→ `/works`
  - 「Get in touch」→ `/contact`
- Vanta WAVES の背景はそのまま残す

## 7. コンテンツ修正（`data/portfolio.ts`）
- **Microsoft（企業PJ）**
  - Azure Speech を使ったアプリ
  - 薬の箱を画像認識し、何の薬かを音声で伝える。視覚が弱った高齢者向け
- **NKE株式会社（企業PJ）**
  - 人工筋肉エアサポは BtoB 向けに限られ、一般消費者には合っていなかった
  - そこで「育児 × エアサポ」の商品を提案した
- **Quick Diaries（クイックダイアリーズ）**（授業 Python基礎）
  - 管理と継続を促し、支えるアプリ
  - オリジナルキャラクター「ダイア」が伴走する
  - タグ：Python ほか
- **復習クエスト**（授業 UI/UX基礎）
  - 企業PJ に時間を取られ、復習時間が足りないという悩みから作った
  - .txt / .md を投入すると、公開情報と半自動で照合して正しい問題集を生成する
  - 完全無料で使える
- **ロストアーカイブ**（個人制作）
  - セキュリティは大事だと知りつつ実感できなかった経験から作った
  - 不思議なダンジョン風のゲームで、実際の脅威に向き合うことでセキュリティ意識を高める
- **Web基礎ポートフォリオ**（授業 Web基礎）
  - 学校生活の活動で「自分という人間」の証明を目指すサイト
  - 「未来の自分と話す」機能では、Gemini API に本人の内面を掘り下げさせている
  - 作品（projects）として掲載し、Activities の授業一覧にも科目名として載せる。説明文は作品側だけに書き、重複させない
- **Activities**
  - 企業PJ ×2
  - 授業：Python基礎 / UI/UX基礎 / Web基礎
  - スポーツフェス実行委員
    - 目標：開催を成功させる
    - 苦労：チーム全体を見渡すこと、効率的な議題を選ぶこと
  - 文化祭 授業講師
    - パスワード管理のセキュリティ講座
    - 計4回、1回あたり平均5人程度
    - 「パスワードクラッカーになろう」ワークショップのフィッシング種明かしが山場
- **stats**：企業PJ 2 / 自作アプリ 3 / 学校行事 2
  - 自作アプリ3つの内訳：Quick Diaries、復習クエスト、ロストアーカイブ
- 論文、およびテンプレートのダミー経歴は削除済み。残っていないか確認する
- 本文に残る文字の矢印と絵文字は、Lucide に置き換えるか削除する

## 8. 実装者に任せる部分
- 各 CSS の細かい値（余白・フォントサイズ）
  - 既存の `Sections.module.css` のトーン（深緑 × ミント）に合わせる
- スプリングの定数（剛性・減衰）。指定の体感（伸びる・縮む・軽いオーバーシュート）になるよう調整する
- グリッチの各フレームの具体的なタイミング（3秒以内であること）
- 各ページの `metadata` の文言

## 9. 検証
- `npm run check` が通ること
- `npm run dev` で以下を目視確認する
  - 6ルートの表示
  - ナビの開閉とブロブの動き（PC 幅 / 375px 幅）
  - ローダーが3秒以内に終わること
  - モザイク遷移
  - パネルの開閉と Esc キー
  - FutureSelf の動作
  - Traits から `/works#id` へのリンク
- macOS の「視差効果を減らす」設定（reduced-motion）を ON にして確認する

## 10. 未確定事項
- GitHub の URL は、現在 `https://github.com` のプレースホルダになっている。正しいアカウント URL をもらって差し替える。もらえるまではプレースホルダのまま実装する
- メールアドレスは `profile.email`（学校のアドレス）を使う
