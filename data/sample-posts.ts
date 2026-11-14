import type { Post } from "@/types/post";

export const samplePosts: Post[] = [
  {
    id: "future-plan",
    slug: "future-plan",
    title: "日記を手軽に毎日書けるようになるアプリを開発する",
    description:
      "日記を書きたくても、毎度３日坊主で終わってしまうジレンマから脱したいという僕自身の悩みから生まれた個人企画。",
    content: [
      "Pythonをメインに扱い、主に3つの機能を搭載したアプリを開発します。",
      "1つ目は、夜のダイアリーライティング。22時から23時59分の間にデスクトップを開けた時、日記記入システムが起動します。",
      "2つ目は、朝の今日のスケジュールを手軽に確認。天気情報、最近の急上昇ニュースを取得し、無操作の一目で知ることができます。",
      "3つ目は、朝の機能、夜の機能ともに、記入が完了するまで他の作業を行えなくなるというルール機能を搭載していることです。",
      "ポイントは日記を３日坊主で終わらせない。絶対に継続させることです。便利機能と完了ルールを掛け算することで継続のレールを構築しています。"
    ],
    publishedAt: "2026-11-02T00:00:00.000Z",
    thumbnail: {
      url: "/images/sample-blog-01.svg",
      width: 1200,
      height: 675,
    },
  },
  {
    id: "first-post",
    slug: "first-post",
    title: "ポートフォリオ制作に挑む",
    description:
      "Next.jsの雛形を起動し、これから制作するサイトの目的を整理しました。",
    content: [
      "授業で学んだことや作ったものをほかの人に伝えるために、このサイトを作ります。",
      "今はサンプルデータを表示しています。第9回の授業で、microCMSから取得した記事へ置き換えます。",
      "授業ごとの変更をGitHubに記録し、サイトをどう改善してきたか分かるようにします。",
    ],
    publishedAt: "2026-11-07T00:00:00.000Z",
    thumbnail: {
      url: "/images/sample-blog-02.jpg",
      width: 1200,
      height: 675,
    },
  },
  {
    id: "react-learning",
    slug: "react-learning",
    title: "Reactポケモン図鑑で学んだこと",
    description:
      "コンポーネント、Props、外部API、ルーティングを使った制作を振り返ります。",
    content: [
      "Reactポケモン図鑑では、画面を役割ごとのコンポーネントに分けました。",
      "PokeAPIから取得したデータを一覧画面と詳細画面に表示し、URLに応じて表示内容を切り替えました。",
      "Next.jsでの制作でも、Reactで学んだコンポーネントの考え方を引き続き使います。",
    ],
    publishedAt: "2026-10-31T00:00:00.000Z",
    thumbnail: {
      url: "/images/sample-blog-03.svg",
      width: 1200,
      height: 675,
    },
  },
];
