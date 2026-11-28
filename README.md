# AI Engineer Portfolio (Next.js)

深いターコイズ × ホワイトの1ページ・ポートフォリオ。スクロール連動の写真演出つき。

## 起動

```bash
npm install
npm run dev      # http://localhost:3000
npm run check    # lint + 型検査 + 本番ビルド
```

Node.js 24系を使います（`.nvmrc` 参照）。

## 構成

| 場所 | 役割 |
| --- | --- |
| `data/portfolio.ts` | 名前・経歴・作品・写真URLなど、書き換える内容はここに集約 |
| `app/` | `layout.tsx`（フォント・メタデータ）、`page.tsx`（セクションの並び）、`globals.css`（色の変数） |
| `components/` | 各セクション。スクロール演出が必要なものだけ `"use client"` |
| `hooks/useScrollFrame.ts` | スクロール通知を1つにまとめ、1フレームに1回だけ各部品へ渡すフック |

## スクロール演出の仕組み

- **Hero**: スクロール量に応じて写真を `scale` と `translate` で動かす
- **ExpandSection**: 高さ300vhの中で `position: sticky` を使い、`clip-path` の切り抜きを広げる
- **ParallaxImage**: 枠の画面内位置から、写真を枠の中でずらしながら拡大する
- **ParallaxBand**: 全幅の写真と、横へ流れる輪郭文字
- **Reveal**: `IntersectionObserver` で画面に入ったら下からフェードイン
- `prefers-reduced-motion` の設定がある人には、動きを止めて静的に表示

## 写真を変える

`data/portfolio.ts` の `unsplash("photo-...")` のIDを、Unsplashで選んだ写真のIDに差し替えます。
画像ホストは `next.config.ts` で `images.unsplash.com` を許可済みです。

## Lab（2ページ目）: 未来の自分から返信が来る

`/lab` に、OpenAI API を使った体験ページがあります。

```bash
cp .env.example .env.local   # OPENAI_API_KEY を記入
npm run dev
```

- `app/api/future-self/route.ts`: 会話生成と、過去ログの要約・価値観の抽出を並行して呼ぶAPI
- `components/lab/FutureSelf.tsx`: 入力フォームと履歴。記録はブラウザの localStorage に保存
- `lib/futureSelf.ts`: 記録の件数に応じた人格の段階（はじめまして → あなた自身になった）
- APIキーはサーバー側だけで使い、ブラウザには出ません。公開する場合は利用量の上限をOpenAI側でも設定してください。
