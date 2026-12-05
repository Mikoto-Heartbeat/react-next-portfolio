# ポートフォリオ再構成 実装計画

> **エージェント向け:** 必須サブスキル: superpowers:subagent-driven-development（推奨）または superpowers:executing-plans でタスクごとに実装すること。ステップはチェックボックス（`- [ ]`）で進捗管理する。

**Goal:** 1ページ構成のポートフォリオを6ルートに分割し、LiquidNav・GlitchLoader・モザイク遷移・ケーススタディパネルを加えて「挑戦／過集中／管理が苦手→自作で克服／好奇心」という人物像が伝わるサイトにする。

**Architecture:** `app/layout.tsx` に共通 UI（LiquidNav・GlitchLoader・MosaicTransition・Footer・ScrollProgress）を置き、各ルートの `page.tsx` は既存セクションコンポーネントを並べるだけの薄いサーバーコンポーネントにする。ページ間遷移は `TransitionProvider`（Context）＋ `TransitionLink`（`next/link` の `onNavigate` で横取り）で演出し、データはすべて `data/portfolio.ts` から読む。

**Tech Stack:** Next 16.3.8（App Router）/ React 19.2.8 / TypeScript 5.9.3 / CSS Modules / GSAP 3.15 / lucide-react 1.x / three 0.134 + vanta WAVES / @google/genai

**Spec:** `docs/superpowers/specs/2026-12-05-portfolio-restructure-design.md`

## Global Constraints

- Next.js のコードを書く前に `node_modules/next/dist/docs/` の該当ガイドを読む（Next 16 は破壊的変更あり。AGENTS.md）
- コードのコメント・コミットメッセージは日本語
- 絵文字・文字の矢印（→ ↓ ↗ など）は使わない。アイコンは Lucide のみ
- アニメーションは `transform` / `opacity`（と演出上必要な `clip-path` / `filter`）のみ、rAF ベース、60fps を目標に Safari / Chrome で動くこと
- `prefers-reduced-motion: reduce` 時：ブロブは瞬間移動・形成アニメ省略／ローダーは 0.3s フェードのみ／モザイク遷移なし／パネルの FLIP なし
- 配色：深緑 `#041B18`、ミント `#D7FFF3`。既存 `Sections.module.css` のトーンに合わせる
- ブレークポイント：モバイル ≤768px、PC ≥769px
- GitHub URL は `https://github.com/Mikoto-Heartbeat`、メールは `profile.email`
- テストフレームワークは無い。各タスクの検証は `npm run check`（lint＋typecheck＋build）と `npm run dev` での目視
- コミットはユーザーが指示したときだけ行う（各タスク末の「コミット」ステップは、ユーザーの許可がある場合のみ実行）

## Review Focus

1. **TransitionLink でのハッシュ付き・同一ページリンク**（`/works#nke` を `/works` 上で押す、`/` 上で `/` を押す）→ モザイクを出さず通常のスクロール／何もしない。Task 5 の目視チェックに含める。
2. **遷移中の連打・ブラウザ戻る**（モザイク中にもう一度リンク／戻るを押す）→ 2重 push せず、マスが画面に残ったままにならない。Task 5 に「pathname 変化かタイムアウト 1.5s でマスを必ず抜く」「遷移中のクリックは無視」を入れる。
3. **ローダーとモザイクの初回同時発火・セッション2回目**（リロード時、別タブ）→ ローダーは sessionStorage があれば一切描画しない（SSR 直後のチラつきも無し）。Task 4 に含める。
4. **パネルを開いたままのナビ操作／リサイズ**（パネル中に Esc 以外でルート遷移、画面回転）→ 遷移時はパネルを閉じてスクロールロックを解除する。Task 6 に含める。
5. **モバイル下部ナビとページ末尾・Footer・FutureSelf 入力欄の重なり**（375px）→ `main` と Footer に下部ナビ分の余白（72px＋10px＋safe-area）を確保し、最後の要素が隠れない。Task 3 に含める。

---

## ファイル構成

| ファイル | 責務 |
|---|---|
| `data/portfolio.ts`（修正） | 文言・作品・活動データ |
| `app/layout.tsx`（修正） | 共通 UI のマウント、metadata 既定値 |
| `app/page.tsx`（修正） | `/`：Hero・ExpandSection・About・ParallaxBand・導線 |
| `app/{traits,works,skills,activities,contact}/page.tsx`（新規） | 各ルート＋`metadata` |
| `components/nav/LiquidNav.tsx` / `.module.css`（新規） | ナビ本体（PC ピル／モバイル下部バー） |
| `components/nav/useSpring.ts`（新規） | rAF スプリング（ブロブ位置と速度） |
| `components/GlitchLoader.tsx` / `.module.css`（新規） | 初回ローダー |
| `components/transition/TransitionProvider.tsx`（新規） | 遷移状態の Context と `navigate()` |
| `components/transition/MosaicTransition.tsx` / `.module.css`（新規） | マス目演出 |
| `components/transition/TransitionLink.tsx`（新規） | `next/link` ラッパー |
| `components/works/CaseStudyPanel.tsx` / `.module.css`（新規） | FLIP パネル |
| `components/Works.tsx`（修正） | カード＋パネル起動、ハッシュハイライト |
| `components/Hero.tsx`（修正） | コピーとボタン |
| `components/Traits.tsx`（修正） | `/works#id` リンク、↓ 削除 |
| 削除 | `components/Nav.tsx`、`components/Nav.module.css`、`app/lab/` |

---

### Task 1: データとコピーの修正

**Files:**
- Modify: `data/portfolio.ts`（`profile.heroLead`、`projects`、`activities`）

**Interfaces:**
- Produces: `profile.heroLead: string`（案C）。`projects` の `id` は `microsoft | nke | dia | review-quest | lost-archive | web-portfolio` のまま、`web-portfolio` は `demo: "future-self"` を持つ。`activities` の要素型は既存どおり `{ label, title, org, text }`。

- [ ] **Step 1: `profile.heroLead` を差し替える**
  値: `"好奇心で飛び込み、過集中で形にする。苦手な管理からも逃げずに、作って乗り越える。"`

- [ ] **Step 2: `projects` の文言を仕様 §7 に合わせる**
  - microsoft：「視覚が弱った高齢者向け」「薬の箱を画像認識し、何の薬かを Azure Speech で音声で伝える」を description と caseStudy に反映
  - nke：「人工筋肉エアサポは BtoB 向けに限られ一般消費者に合っていなかった → 育児 × エアサポを提案」を課題／工夫に
  - dia（Quick Diaries）：授業 Python基礎、管理と継続を支える、オリジナルキャラ「ダイア」が伴走。tags に `"Python"` を含める
  - review-quest：授業 UI/UX基礎、企業PJ に時間を取られ復習時間が足りない悩みが発端、.txt / .md 投入 → 公開情報と半自動照合して正しい問題集を生成、完全無料
  - lost-archive：個人制作、セキュリティの大切さを実感できなかった経験が発端、不思議なダンジョン風ゲームで実際の脅威に向き合う
  - web-portfolio：授業 Web基礎、「自分という人間」の証明、FutureSelf は Gemini API に本人の内面を掘り下げさせる。`demo: "future-self"`

- [ ] **Step 3: `activities` を並べ直す**
  順に：企業PJ（Microsoft）、企業PJ（NKE）、授業（`text` は科目名のみ「Python基礎 / UI/UX基礎 / Web基礎」。Web基礎の説明文は作品側に移し重複させない）、スポーツフェス実行委員（目標：開催を成功させる／苦労：チーム全体を見渡すこと・効率的な議題選び）、文化祭 授業講師（パスワード管理講座、計4回・平均5人程度、「パスワードクラッカーになろう」のフィッシング種明かしが山場）。

- [ ] **Step 4: 残骸チェック**
  Run: `grep -rnE "論文|LLM|MLOps|マルチモーダル|→|↓|↗|←" data components app`
  Expected: `app/layout.tsx` の description と、Task 7 で直す箇所以外にヒットしない（data/ は0件）

- [ ] **Step 5: 検証** — Run: `npm run typecheck` / Expected: `components/Works.tsx` の TS2339（`project.href`）以外のエラー無し（Task 6 で解消）

---

### Task 2: ルート分割と layout

**Files:**
- Modify: `app/layout.tsx`、`app/page.tsx`
- Create: `app/traits/page.tsx`、`app/works/page.tsx`、`app/skills/page.tsx`、`app/activities/page.tsx`、`app/contact/page.tsx`
- Delete: `app/lab/`（`page.tsx`、`lab.module.css`）、`components/Nav.tsx`、`components/Nav.module.css`

**Interfaces:**
- Consumes: 既存セクションコンポーネント（`Hero`、`ExpandSection`、`About`、`ParallaxBand`、`Traits`、`Works`、`Skills`、`Activities`、`Contact`、`Footer`、`ScrollProgress`）
- Produces: layout の `<body>` 構造 `ScrollProgress → (Task 3–5 の共通 UI 差し込み位置) → <main id="main">{children}</main> → Footer`。各 page は `export const metadata: Metadata`。

- [ ] **Step 1: ドキュメントを読む** — `node_modules/next/dist/docs/` の layout / page / metadata の章。
- [ ] **Step 2: layout を修正** — `metadata.title` を `{ default: "Mikoto Nakamura — Portfolio", template: "%s | Mikoto Nakamura" }`、description を実態（企業PJ・自作アプリ・学校行事を通じて挑戦と過集中で形にする学生エンジニア 等）に直す。`ScrollProgress` と `Footer` を layout に移す。
- [ ] **Step 3: `app/page.tsx`** — Hero・ExpandSection・About・ParallaxBand と、各ページへの導線（`navItems` から Home 以外の5件を並べるリンク群。この時点では `next/link`、Task 5 で `TransitionLink` に差し替え）。
- [ ] **Step 4: 5ルートを作成** — 各ファイルは該当コンポーネント1つ＋`metadata`（title: `Traits` / `Selected Works` / `Skills` / `Activities` / `Contact`、description は各1文）。
- [ ] **Step 5: 削除** — `app/lab/`、`Nav.tsx`、`Nav.module.css`。`grep -rn "Nav\"\|/lab\|#traits\|#works\|#contact" app components` で参照残りを確認し、アンカーリンクはルートに直す（Works の traits リンクは Task 6）。
- [ ] **Step 6: 検証** — `npm run lint && npm run build`（typecheck は Task 6 まで Works の1件を許容）。`npm run dev` で6ルートが表示されること。

---

### Task 3: LiquidNav

**Files:**
- Create: `components/nav/LiquidNav.tsx`、`components/nav/LiquidNav.module.css`、`components/nav/useSpring.ts`
- Modify: `app/layout.tsx`（`<LiquidNav />` をマウント）、`app/globals.css`（モバイル時の下部余白）

**Interfaces:**
- Consumes: `navItems`、`NavHref`、`profile.email`、`profile.socials`
- Produces:
  - `export function LiquidNav(): JSX.Element`（クライアントコンポーネント）
  - `export function useSpring(opts: { stiffness: number; damping: number; reduced: boolean }): { set(target: number): void; subscribe(cb: (pos: number, vel: number) => void): () => void }` — 値は rAF で更新し React state を経由しない（再レンダーなし）
  - ページリンクは Task 5 で `TransitionLink` に差し替えられるよう、`<Link>` 生成を1か所にまとめる

- [ ] **Step 1: `useSpring` を実装** — 半陰的オイラー法で `vel += (target - pos) * k * dt; vel *= damping^dt; pos += vel * dt`。|vel| と |target-pos| が閾値未満で rAF を止める。`reduced` 時は `set` で即座に pos=target。
- [ ] **Step 2: マークアップ** — `<nav aria-label="メインナビゲーション">`。上段6リンク（House / Sparkles / LayoutGrid / Wrench / CalendarDays / Mail）に `aria-label={label}`、現在ページに `aria-current="page"`（`usePathname`）。下段（PC のみ）：Github（外部、`target="_blank" rel="noreferrer"`）、AtSign（`mailto:${profile.email}`）、ArrowUp（`window.scrollTo({ top: 0, behavior })`、reduced 時は `auto`）。PC 用 Menu ボタン（`aria-expanded`、`aria-controls`）。
- [ ] **Step 3: CSS** — PC ピル：幅 72px、高さ 85vh、`#041B18`、`backdrop-filter: blur(20px)`（`-webkit-` 併記）、radius 999px、左端固定。モバイル（≤768px）：下部固定、高さ 72px、幅 `calc(100% - 20px)`、Menu ボタンと下段非表示、常時表示。選択中アイコン：文字 `#041B18`、背景 `#D7FFF3`。
- [ ] **Step 4: ブロブ** — 48px `#D7FFF3`、3段 box-shadow（`0 0 12px`, `0 0 28px`, `0 0 56px` で透明度を下げるミント）。目標は hover / focus 中アイコンの中心（PC は Y、モバイルは X。モバイルはタップ時のみ）、離れたら現在ページへ戻る。`subscribe` で `transform: translate3d(...) scale(sx, sy)`、変形量は `min(|vel| / 速度上限, 1)` で `scaleX 1→1.25`・`scaleY 1→0.9` を補間（モバイルは軸を入れ替え）。
- [ ] **Step 5: gooey フィルタ** — インライン SVG `<filter id="goo">`（feGaussianBlur stdDeviation≈8 → feColorMatrix `0 0 0 18 -7` → feComposite atop）。ブロブ層のみに適用。
- [ ] **Step 6: 形成アニメ（PC）** — GSAP timeline 0.6〜0.9s：円（72×72）→ 横伸び → 縦伸び（85vh）→ アイコン fade-in。閉じるときは `timeline.reverse()`。reduced 時は即表示／即非表示。初期状態は閉。Esc で閉じフォーカスを Menu ボタンへ。
- [ ] **Step 7: 余白（Review Focus 5）** — ≤768px で `main` と Footer に `padding-bottom: calc(82px + env(safe-area-inset-bottom))`。
- [ ] **Step 8: 検証** — `npm run check`（Works の1件以外）。dev で PC 幅：開閉アニメ、ホバー／Tab でブロブがオーバーシュートしつつ伸縮して移動、現在ページで停止。375px：下部バー、タップでブロブ横移動、Footer と最終要素が隠れない。reduced-motion ON で瞬間移動。

---

### Task 4: GlitchLoader

**Files:**
- Create: `components/GlitchLoader.tsx`、`components/GlitchLoader.module.css`
- Modify: `app/layout.tsx`

**Interfaces:**
- Produces: `export function GlitchLoader(): JSX.Element | null`。sessionStorage キー `"mn-loader-seen"`。

- [ ] **Step 1: 表示判定（Review Focus 3）** — `<head>` に置く小さなインライン script で、sessionStorage にキーがあれば `<html data-loader="off">` を付ける。CSS で `[data-loader="off"] .loader { display: none }` とし、SSR 直後のチラつきを防ぐ。コンポーネントはマウント時にキーを確認し、あれば `null` を返す。
- [ ] **Step 2: 演出** — 全画面 `#041B18` に「MIKOTO NAKAMURA」と 0→100% カウンタ（rAF、約2.0s）。CSS keyframes で RGB ずれ（`text-shadow` 赤／シアン）、横帯 `clip-path: inset()` スライス、全体の `translate`＋`skew` 揺れと `filter: blur`、終盤 0.2s の強いグリッチ → opacity 0。合計 2.4s。
- [ ] **Step 3: 終了保証** — 完了時と `setTimeout(3000)` のどちらか早い方でアンマウントし、キーを書き込む。ローダーは `pointer-events: none` にしない（演出中の誤操作防止）が、ページ本体は下で描画済み。
- [ ] **Step 4: reduced-motion** — 0.3s のフェードのみ。
- [ ] **Step 5: 検証** — `npm run check`。dev の新規タブで3秒以内に消える、リロードでは出ない、新しいタブ（新セッション）では出る、reduced-motion でフェードのみ。

---

### Task 5: モザイク遷移と TransitionLink

**Files:**
- Create: `components/transition/TransitionProvider.tsx`、`components/transition/MosaicTransition.tsx`、`components/transition/MosaicTransition.module.css`、`components/transition/TransitionLink.tsx`
- Modify: `app/layout.tsx`（Provider で包み、`<MosaicTransition />` をマウント）、`components/nav/LiquidNav.tsx`・`app/page.tsx`・`components/Hero.tsx`・`components/Traits.tsx` などの内部リンクを `TransitionLink` に置換

**Interfaces:**
- Produces:
  - `useTransitionNav(): { navigate(href: string): void; phase: "idle" | "covering" | "revealing" }`
  - `TransitionProvider({ children })`
  - `TransitionLink(props: React.ComponentProps<typeof Link>)` — `onNavigate` で `e.preventDefault()` して `navigate(href)` を呼ぶ。修飾キー・外部リンクは `onNavigate` が発火しないため自動で素通し。同一パス（ハッシュ違い含む）は `navigate` を呼ばず既定動作に任せる。
- Consumes: Link の `onNavigate`（`node_modules/next/dist/docs/` の Link 章で確認済み）

- [ ] **Step 1: Provider** — `navigate(href)`：`phase !== "idle"` なら無視（Review Focus 2）。reduced 時は即 `router.push`。それ以外は `covering` にし、Mosaic の覆い完了コールバックで `router.push(href)`。`usePathname` の変化で `revealing` → 完了で `idle`。pathname が変わらないまま 1.5s 経ったら強制的に `revealing`（安全弁）。
- [ ] **Step 2: Mosaic** — 12×8（≤768px は 6×10）のマスを `phase !== "idle"` のときだけ描画。各マス `#041B18`、GSAP で `scale 0→1`、stagger は中央からの距離順（`gsap` の `stagger: { grid, from: "center", amount }`）、覆い約0.45s・抜け約0.45s。約1/6 のマスに等幅の16進文字列（ランダム生成、例 `0x3fa9`）を一瞬表示。
- [ ] **Step 3: TransitionLink と置換** — ナビ、Home の導線、Hero ボタン、Traits の `/works#id` を置換。戻る／進む（popstate）は Provider を通らないので演出なし。
- [ ] **Step 4: 検証** — `npm run check`。dev で：ナビ遷移でモザイク（約0.9s）、Cmd+クリックは新タブで演出なし、GitHub リンクは演出なし、同一ページリンク・`/works#id` を `/works` 上で押すと演出なし（Review Focus 1）、遷移中の連打で2重遷移しない、戻るボタンで演出なし、reduced-motion で演出なし。

---

### Task 6: Works とケーススタディパネル

**Files:**
- Create: `components/works/CaseStudyPanel.tsx`、`components/works/CaseStudyPanel.module.css`
- Modify: `components/Works.tsx`

**Interfaces:**
- Consumes: `Project`、`traitNameById`、`FutureSelf`（`components/lab/FutureSelf`）
- Produces: `CaseStudyPanel(props: { project: Project | null; originRect: DOMRect | null; onClose(): void })`

- [ ] **Step 1: Works 修正** — `<a href={project.href}>` を削除し `<button aria-haspopup="dialog">Case study <ArrowUpRight /></button>` に。クリックでカードの `getBoundingClientRect()` と opener 要素を保持してパネルを開く。特性タグのリンクは `/traits`（`TransitionLink`）。これで TS2339 が解消する。
- [ ] **Step 2: パネル** — `role="dialog" aria-modal="true" aria-labelledby`。中身：写真、タイトル（＋jp）、課題／工夫／結果、tags、関連特性。`project.demo === "future-self"` なら `<FutureSelf />` を埋め込む。
- [ ] **Step 3: FLIP** — 全画面の最終配置で描画し、`originRect` との差から `x, y, scaleX, scaleY` を算出して GSAP で from → identity（transform のみ、約0.5s）。閉じるときは逆。reduced 時はフェードのみ。
- [ ] **Step 4: 閉じる・フォーカス** — X ボタン、Esc、背景クリック。Tab をパネル内で循環、`body` に `overflow: hidden`、閉じたら opener にフォーカス。`usePathname` 変化時は即閉じてロック解除（Review Focus 4）。
- [ ] **Step 5: ハッシュハイライト** — マウント時と `hashchange` で `location.hash` の id のカードへ `scrollIntoView`（reduced 時は `auto`）し、1.6s のハイライト用クラスを付与。
- [ ] **Step 6: 検証** — `npm run check` がエラー0。dev で：パネルがカード位置から広がる、3通りで閉じる、Tab が外に出ない、閉じた後フォーカスが戻る、web-portfolio で FutureSelf が API 応答を返す、`/traits` から `/works#nke` で該当カードがハイライト、パネル中にナビ遷移してもスクロールが固まらない。

---

### Task 7: Hero・Traits と矢印・絵文字の掃除

**Files:**
- Modify: `components/Hero.tsx`（＋必要なら `Hero.module.css`）、`components/Traits.tsx`、ヒットした各ファイル

**Interfaces:**
- Consumes: `profile.heroLead`、`TransitionLink`

- [ ] **Step 1: Hero** — サブコピーに `profile.heroLead`。ボタン「View Works」＋`ArrowRight` → `/works`、「Get in touch」→ `/contact`（どちらも `TransitionLink`）。Vanta はそのまま。
- [ ] **Step 2: Traits** — ↓ を削除。根拠作品リンクは `/works#<id>`（`TransitionLink`）。
- [ ] **Step 3: 掃除** — Run: `grep -rnP "[→←↑↓↗↘➜➔▶︎▸]|[\x{1F300}-\x{1FAFF}\x{2600}-\x{27BF}]" app components data`
  Expected: 0件（ヒットは Lucide に置換か削除）
- [ ] **Step 4: 検証** — `npm run check`。dev で Hero のボタンが遷移する。

---

### Task 8: 最終確認

- [ ] **Step 1:** `npm run check` が成功（lint・typecheck・build すべて）
- [ ] **Step 2:** 仕様 §9 の目視リストを PC 幅と 375px で確認：6ルート表示／ナビの開閉とブロブ／ローダー3秒以内／モザイク遷移／パネル開閉と Esc／FutureSelf／Traits から `/works#id`
- [ ] **Step 3:** macOS「視差効果を減らす」ON で、ブロブ瞬間移動・ローダー 0.3s フェード・遷移演出なし・パネルはフェードのみ
- [ ] **Step 4:** Safari と Chrome でブロブ移動とモザイクがカクつかないこと（Performance パネルで長いフレームが無い）
- [ ] **Step 5:** 結果をユーザーに報告し、コミットするか確認する
