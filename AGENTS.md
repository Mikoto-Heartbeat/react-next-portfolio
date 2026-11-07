# Codex作業方針

このリポジトリは、専門学校1年生がNotionの手順に沿ってポートフォリオ兼ブログを制作する教材です。教材版は `curriculum/edition.json` で確認します。教科書画像や本文をリポジトリへ転載せず、参照箇所と独自の実装指示を管理します。

## 授業スタイル

授業は個別進度です。標準回は学習順序と到達目安であり、開始日や停止位置ではありません。完了した学生は先へ進み、教員は実装・エラー解決・設計・デザインを支援します。共通の提出日だけを区別してください。

第7回は「既習内容の定着・個別の進度調整」と表現します。学校行事や休暇の名称を学生向け教材に追加しません。第8回はCMS準備、第9回は一覧、第10回は詳細、第11回は公開とCMS更新確認、第12回は品質改善です。ブログの説明後に作品へ応用し、二つの実装を同時に追わせません。

## 出発点と完成状態

開始時はページ、共通レイアウト、サンプルデータ、画像、安全な本文表示、接続設定用関数を提供します。`lib/posts.ts`と`lib/works.ts`はサンプルを返し、CMS取得の解答を初期状態へ先回りして有効化しません。

学生はT05→T06→T08→T09→T10→T11→T12を進めます。T07は補完と先行の案内です。完成状態は自分のプロフィール、CMSのブログ・作品の一覧と詳細、本文、画像、Not Found、公開と更新確認、メタデータを備えるサイトです。

教科書3-3のmap・props・型、5-3のSDK・環境変数・async/awaitは、雛形に実装済みという理由だけでは省略しません。小さな変更と画面確認を行うタスクへ対応させます。教科書のページ全削除、CSS全削除、CMSコンテンツ全削除を雛形へ適用させません。

## 教材とコードを一致させる

- 各タスクに開始条件、読む項とページ、編集ファイル、変更範囲、コード、確認結果、次のタスクを示します。
- 「同じように実装する」だけで差分の判断を学生に丸投げしません。追記と関数置換とファイル全置換を区別します。
- T09/T10のコードは `curriculum/steps/*.ts.txt` を検証元とし、Notionに同じ内容を載せます。
- 初期の `Post.content` と `Work.content` は `string | string[]` です。`RichTextBody`は `content` を受け取り、配列は通常のテキスト、HTML文字列はサニタイズして表示します。旧版の `html` Propsを混ぜません。
- この版に `CONTENT_SOURCE` 環境変数はありません。未実装の取得関数はサンプル、T09/T10を実装後はCMSを使用します。
- 接続後の設定不足や通信障害をサンプルへの自動フォールバックで隠しません。

## 技術と安全

Node.js 24系、Next.js 16系、React 19系、TypeScriptを使用し、具体的なバージョンはpackage.jsonを基準にします。App Router、CSS Modulesを使い、追加のUIライブラリは明示的な依頼がある場合だけ導入します。

サーバー処理はServer Componentに置き、状態やイベントが必要な部分だけClient Componentにします。`params`等の非同期APIは対応する型に従います。microCMSのキーはGET専用とし、NEXT_PUBLIC_を付けず、コード・Notion・ログ・テストデータへ実キーを含めません。

クライアントはlib/microcms.ts、ブログの取得はlib/posts.ts、作品の取得はlib/works.tsに置きます。API取得をpage.tsxへ直接書きません。詳細の404と認証・通信・エンドポイントの障害を区別します。HTMLは提供する共通部品で不要な要素・属性を除去します。

標準経路では `cache: "no-store"` とルートレイアウトの `dynamic = "force-dynamic"` を組み合わせています。CMSの更新を実際に確認することを優先し、キャッシュや再検証は別の発展タスクです。force-dynamicを残したまま再検証が有効になったと説明しないでください。更新確認ではページ全体を再読み込みします。

画像はnext/imageと許可したmicroCMS画像ホストを使います。無彩色、単一カラム、文字・余白・境界線を基礎に、学生のデザインを特定のテーマへ誘導しません。配色、文字組み、情報配置は学生が選択し、その理由を記録します。

## ブランチとPR

この本文照合版の作業ブランチは `curriculum/textbook-walkthrough`、通常の統合先はmasterです。作業ブランチを作成したら、変更をコミットしてPRまで作成します。レビューとマージは区別し、明示された依頼なしにマージしません。

旧 `checkpoint/week-07-start`、`checkpoint/week-10-start`、`checkpoint/week-11-start`、`reference/optional-category-complete` は別版として保持します。新版の通常手順や復帰先へ混在させず、削除・強制更新もしません。新版は現在の作業を保存し、同じ版の実装例と対象ファイルだけを比較して復帰します。

教材段階のレビュー専用Draft PRは、マージする通常PRとは用途を区別します。PR本文には目的、Base/Head、未完成として残した部分、検証した範囲と未検証の範囲を記録します。

## 検証

````bash
npm run lint
npm run typecheck
npm run build
npm run test:curriculum
````

Curriculum walkthroughはstarter、blog-list、both-lists、blog-detail、completeの5段階を検証します。テストのためのモックはCI専用です。学生の公開サイトへ組み込まず、実CMSに接続したと偽装しません。

CIの成功はモック環境のコード検証です。Notionのコードとstepsの一致、Notionのテーブル・コードブロックの保存状態、実CMSの画面・権限・画像、Vercelの公開、実際の更新反映、ブラウザ操作は別途確認し、未確認の作業を完了と報告しません。

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
