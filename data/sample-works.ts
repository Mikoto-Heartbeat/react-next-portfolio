import type { Work } from "@/types/work";

export const sampleWorks: Work[] = [
  {
    id: "quick-diary",
    slug: "quick-diary",
    title: "クイックダイアリー",
    description:
      "毎日の記録を手軽に続け、朝はニュースをすぐ確認できる体験を目指すアプリです。現在開発中です。",
    content: [
      "目的 — 毎日の日記を手軽に書く習慣をつくり、朝起きたらすぐニュースを確認できる体験を目指しています。",
      "担当 — 開発、企画提案、設計、マーケティング。",
      "使用技術・領域 — Python、データベース、マーケティング。",
      "進捗 — 開発途中。現在は夜機能、主に日記入力のシステムを開発しています。",
    ],
    thumbnail: {
      url: "/images/sample-work-01.svg",
      width: 1200,
      height: 900,
    },
    thumbnailAlt:
      "朝のニュース欄と夜の日記欄を並べた、クイックダイアリーの制作イメージ",
    category: "APP DEVELOPMENT",
    sortOrder: 1,
    mediaType: "image",
  },
  {
    id: "microsoft-azure-speech",
    slug: "microsoft-azure-speech",
    title: "誰一人取り残さない音声AIプロジェクト",
    description:
      "Azure Speechをテーマに、身近な誰かの「困った」を音声AIで助ける方法を考えるMicrosoft企業プロジェクトです。現在はアイデア出しの段階です。",
    content: [
      "テーマ — Azure Speechで創る「誰一人取り残さない」音声AIプロジェクト。",
      "コンセプト — AIを上手に使うことではなく、AIで誰かを助けること。身近な誰かの「困った」を見つけ、自分たちのアイデアを形にします。",
      "対象 — 身の回りや社会で困っている人。",
      "使用技術 — Azure Speechをテーマに検討中。具体的な機能や実装はこれから決めます。",
      "現在の進捗 — チームでアイデア出しをしています。",
      "担当範囲 — チーム内で調整中です。",
    ],
    thumbnail: {
      url: "/images/microsoft-voice-ai.svg",
      width: 1200,
      height: 900,
    },
    thumbnailAlt:
      "Microsoftの音声AIプロジェクトの企画ボード。音声の波形と、誰かを助けるアイデアを探す段階を表現",
    category: "MICROSOFT / AZURE SPEECH",
    sortOrder: 2,
    mediaType: "image",
  },
  {
    id: "react-pokemon-zukan",
    slug: "react-pokemon-zukan",
    title: "Reactポケモン図鑑",
    description:
      "React、TypeScript、外部API、ルーティングを使って制作したポケモン図鑑です。",
    content: [
      "PokeAPIから取得したデータを使い、ポケモンの一覧と詳細を表示するWebアプリを制作しました。",
      "画面を役割ごとのコンポーネントに分け、Propsを使って必要なデータを受け渡しています。",
      "制作中に起きた問題と解決方法を記録し、ほかの人が実装内容を確認できるようにすることを目指しました。",
    ],
    thumbnail: {
      url: "/images/pokedex-study.svg",
      width: 1200,
      height: 675,
    },
    category: "Web App",
    year: 2026,
    sortOrder: 3,
    mediaType: "image",
  },
  {
    id: "about-me-site",
    slug: "about-me-site",
    title: "自己紹介サイト",
    description:
      "HTML、CSS、JavaScriptで制作した、学んだことを紹介するWebサイトです。",
    content: [
      "自分のプロフィール、学習中の技術、制作物を複数のページに分けて掲載しました。",
      "スマートフォンでもPCでも読みやすいように、画面幅に応じてレイアウトを調整しています。",
      "GitHub Pagesで公開し、ほかの人がURLから見られるようにしました。",
    ],
    thumbnail: {
      url: "/images/sample-work-02.svg",
      width: 1200,
      height: 675,
    },
    category: "Portfolio",
    year: 2025,
    sortOrder: 4,
    mediaType: "image",
  },
];
