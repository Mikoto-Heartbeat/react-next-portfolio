リポジトリ内の`.tsx`をすべて洗い出し、ページ構成・共通部品・教材用コードなどに分類して役割を説明します。

Find files matching `**/*.tsx`

Read 
Completed with input: {
  "path": "/Users/mikotoha/Desktop/京都テック/ウェブ基礎/react-next-portfolio/components/NavMenu.tsx"
}

Read 
Completed with input: {
  "path": "/Users/mikotoha/Desktop/京都テック/ウェブ基礎/react-next-portfolio/components/HeroMedia.tsx"
}

Read 
Completed with input: {
  "path": "/Users/mikotoha/Desktop/京都テック/ウェブ基礎/react-next-portfolio/components/RichTextBody.tsx"
}

Read 
Completed with input: {
  "path": "/Users/mikotoha/Desktop/京都テック/ウェブ基礎/react-next-portfolio/components/MatrixRain.tsx"
}

Read 
Completed with input: {
  "path": "/Users/mikotoha/Desktop/京都テック/ウェブ基礎/react-next-portfolio/components/MediaImage.tsx"
}

Read 
Completed with input: {
  "path": "/Users/mikotoha/Desktop/京都テック/ウェブ基礎/react-next-portfolio/components/FeaturedWorks.tsx"
}

Read 
Completed with input: {
  "path": "/Users/mikotoha/Desktop/京都テック/ウェブ基礎/react-next-portfolio/components/Container.tsx"
}

Read 
Completed with input: {
  "path": "/Users/mikotoha/Desktop/京都テック/ウェブ基礎/react-next-portfolio/components/InitialLoadingExperience.tsx"
}

Read 
Completed with input: {
  "path": "/Users/mikotoha/Desktop/京都テック/ウェブ基礎/react-next-portfolio/components/SiteHeader.tsx"
}

Read 
Completed with input: {
  "path": "/Users/mikotoha/Desktop/京都テック/ウェブ基礎/react-next-portfolio/components/WorksExplorer.tsx"
}

Read 
Completed with input: {
  "path": "/Users/mikotoha/Desktop/京都テック/ウェブ基礎/react-next-portfolio/components/WorkCard.tsx"
}

Read 
Completed with input: {
  "path": "/Users/mikotoha/Desktop/京都テック/ウェブ基礎/react-next-portfolio/components/PostCard.tsx"
}

Read 
Completed with input: {
  "path": "/Users/mikotoha/Desktop/京都テック/ウェブ基礎/react-next-portfolio/components/AdaptiveWorkVideo.tsx"
}

Read 
Completed with input: {
  "path": "/Users/mikotoha/Desktop/京都テック/ウェブ基礎/react-next-portfolio/components/SiteFooter.tsx"
}

Read 
Completed with input: {
  "path": "/Users/mikotoha/Desktop/京都テック/ウェブ基礎/react-next-portfolio/app/layout.tsx"
}

Read 
Completed with input: {
  "path": "/Users/mikotoha/Desktop/京都テック/ウェブ基礎/react-next-portfolio/app/page.tsx"
}

Read 
Completed with input: {
  "path": "/Users/mikotoha/Desktop/京都テック/ウェブ基礎/react-next-portfolio/app/profile/page.tsx"
}

Read 
Completed with input: {
  "path": "/Users/mikotoha/Desktop/京都テック/ウェブ基礎/react-next-portfolio/app/works/page.tsx"
}

Read 
Completed with input: {
  "path": "/Users/mikotoha/Desktop/京都テック/ウェブ基礎/react-next-portfolio/app/works/[slug]/page.tsx"
}

Read 
Completed with input: {
  "path": "/Users/mikotoha/Desktop/京都テック/ウェブ基礎/react-next-portfolio/app/blog/page.tsx"
}

Read 
Completed with input: {
  "path": "/Users/mikotoha/Desktop/京都テック/ウェブ基礎/react-next-portfolio/app/blog/[slug]/page.tsx"
}

Read 
Completed with input: {
  "path": "/Users/mikotoha/Desktop/京都テック/ウェブ基礎/react-next-portfolio/app/not-found.tsx"
}

Read 
Completed with input: {
  "path": "/Users/mikotoha/Desktop/京都テック/ウェブ基礎/react-next-portfolio/app/error.tsx"
}

Search for `\b(NavMenu|HeroMedia|RichTextBody|MatrixRain|MediaImage|FeaturedWorks|Contain...`

このリポジトリには`.tsx`ファイルが23個あります。`.tsx`は、TypeScriptとJSX（画面の構造を記述する構文）を組み合わせたファイルです。

## ページ・ルート

`app/`内のページは、Next.jsの規則に従ってURLに対応します。特に指定がないページはServer Componentとして動き、データ取得などをサーバー側で行います。

- `app/layout.tsx`：全ページ共通の土台です。フォント、メタデータ、ローディング画面、背景演出、ナビゲーション、フッターを配置します。
- `app/page.tsx`：ホームページです。作品とブログ記事を取得し、プロフィール紹介や制作物などを表示します。
- `app/profile/page.tsx`：プロフィール、学習中の技術、目標、外部リンクを表示します。
- `app/works/page.tsx`：作品一覧です。作品データを取得し、作品カードを並べます。
- `app/works/[slug]/page.tsx`：作品詳細です。URLの`slug`から作品を探し、タイトル・画像・本文を表示します。該当作品がなければ404を呼び出します。
- `app/blog/page.tsx`：ブログ一覧です。記事データを取得し、記事カードを並べます。
- `app/blog/[slug]/page.tsx`：ブログ詳細です。記事をURLから探し、公開日・画像・本文を表示します。
- `app/not-found.tsx`：ページが存在しない場合の404画面です。
- `app/error.tsx`：ページ内で予期しないエラーが起きた時の画面です。「もう一度試す」操作で再試行できます。イベントやエラー記録にブラウザー機能を使うため、Client Componentです。

## 共通部品

- `components/Container.tsx`：内容の最大幅や左右余白をそろえる箱です。各ページのレイアウトで再利用します。
- `components/NavMenu.tsx`：ホーム・プロフィール・作品・ブログへのサイドナビゲーションです。現在の共通レイアウトから使われています。
- `components/SiteFooter.tsx`：ロゴ、著作権表記、GitHubリンクを表示する共通フッターです。
- `components/SiteHeader.tsx`：ロゴとナビゲーションを持つヘッダー部品です。
- `components/InitialLoadingExperience.tsx`：ページの準備状況に合わせてローディング画面を管理し、完了後に本編を操作可能にします。状態・タイマー・ブラウザーAPIを使うためClient Componentです。
- `components/MatrixRain.tsx`：Canvasに文字のアニメーションを描画します。画面サイズや動きを減らす設定をブラウザーから取得するためClient Componentです。

## 作品・ブログの表示部品

- `components/WorkCard.tsx`：作品一覧の1件分を表示します。画像・タイトル・説明をまとめます。
- `components/PostCard.tsx`：ブログ一覧の記事1件分を表示します。日付・画像・タイトル・説明をまとめます。
- `components/RichTextBody.tsx`：本文を表示します。段落配列は段落として描画し、HTML文字列はサニタイズしてから挿入します。
- `components/MediaImage.tsx`：Next.jsの画像部品を包み、読み込みに失敗した場合は代替表示に切り替えます。その切替にReactのstateを使うClient Componentです。
- `components/FeaturedWorks.tsx`：注目作品を1件ずつ切り替えるカルーセルです。前後ボタンと表示中の作品をReactのstateで管理します。
- `components/WorksExplorer.tsx`：作品をカテゴリで絞り込む一覧部品です。選択カテゴリをReactのstateで管理します。
- `components/HeroMedia.tsx`：トップの背景に画像または動画を表示します。
- `components/AdaptiveWorkVideo.tsx`：画面幅に合わせて動画を選び、画面に近づいた時に読み込みます。DOM監視などのブラウザーAPIを使うClient Componentです。

## 現在の利用状況

リポジトリ内の参照を確認すると、`SiteHeader`、`HeroMedia`、`FeaturedWorks`、`WorksExplorer`、`AdaptiveWorkVideo`は現在のページから呼び出されていません。`MediaImage`は後半の3部品から参照されていますが、それらが未接続のため、現在のページでは使われていない構成です。

現在の中心的な流れは、`app/layout.tsx`が共通枠を作り、各`app/.../page.tsx`がページ内容を返し、必要な箇所で共通部品を組み合わせる形です。