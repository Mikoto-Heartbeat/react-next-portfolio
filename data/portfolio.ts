// 自分の内容に書き換えるのは、基本的にこのファイルだけです。
// 写真は Unsplash の写真ID（photo-...）を差し替えるだけで変えられます。

const unsplash = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=2400&q=80`;

export type Photo = { src: string; alt: string };

export const photos = {
  hero: { src: unsplash("photo-1507525428034-b723cf961d3e"), alt: "ターコイズブルーの海" },
  circuit: { src: unsplash("photo-1518770660439-4636190af475"), alt: "回路基板のクローズアップ" },
  // 人物写真は本人と誤解されるため、イメージ写真にしている
  about: { src: unsplash("photo-1485827404703-89b55fcc595e"), alt: "ロボットのイメージ" },
  globe: { src: unsplash("photo-1451187580459-43490279c0fa"), alt: "ネットワークでつながる地球" },
} satisfies Record<string, Photo>;

const GITHUB = "https://github.com/Mikoto-Heartbeat";

export const profile = {
  name: "Mikoto Nakamura",
  nameJa: "中村 命音",
  role: "Student Engineer",
  year: "2026",
  heroLead:
    "スーパーAIエンジニア専攻の学生、中村命音です。Web制作と生成AIを軸に、学んだことを“触れるかたち”にして公開しています。",
  github: GITHUB,
} as const;

export const navItems = [
  { href: "#about", label: "About" },
  { href: "#works", label: "Works" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "/lab", label: "Lab" },
] as const;

export const aboutParagraphs = [
  "スーパーAIエンジニア専攻で、Web・UI/UX・Pythonの基礎から学んでいる学生です。学んだことは、実際に触れる形にして確かめるようにしています。",
  "最近は、Next.jsでのサイト制作、Gemini APIを使った体験づくり、Pythonでの画像処理に取り組んでいます。",
];

export type Project = {
  id: string;
  num: string;
  title: string;
  jp: string;
  description: string;
  tags: string[];
  photo: Photo;
  /** 詳細ページやリポジトリのURL。ないときはリンクを出さない */
  href?: string;
  /** リンクの文言（既定: "Case study →"） */
  linkLabel?: string;
};

// TODO(命音): 写真は仮のイメージ。実際の画面のスクリーンショットに差し替えると、伝わり方が大きく変わる。
// TODO(命音): 「Quick Diaries」と「Microsoft Project」は、担当したことや使った技術を追記する。
export const projects: Project[] = [
  {
    id: "future-self",
    num: "01",
    title: "Future Self Lab",
    jp: "1年後の自分から返信が届くAI体験",
    description:
      "今日の出来事を書くと、Gemini APIが「1年後の自分」として返信するデモ。記録を要約して記憶として渡し、書くほど口調が本人に近づいていきます。",
    tags: ["Gemini API", "Next.js", "TypeScript", "Route Handler"],
    photo: { src: unsplash("photo-1677442136019-21780ecad995"), alt: "AIのイメージ" },
    href: "/lab",
    linkLabel: "Try the demo →",
  },
  {
    id: "quick-diaries",
    num: "02",
    title: "Quick Diaries",
    jp: "クイックダイアリーズ アプリ開発",
    description: "日記アプリ「クイックダイアリーズ」の開発に取り組みました。",
    tags: ["App Development"],
    photo: { src: unsplash("photo-1507525428034-b723cf961d3e"), alt: "静かな海のイメージ" },
  },
  {
    id: "portfolio",
    num: "03",
    title: "Portfolio",
    jp: "このポートフォリオサイトの設計・実装",
    description:
      "HTMLで作った展示サイトをもとに、Next.jsとTypeScriptで再設計。スクロールに連動する写真演出と、動きを減らす設定への対応を自分で実装しました。",
    tags: ["Next.js", "React", "TypeScript", "Vanta.js"],
    photo: { src: unsplash("photo-1558494949-ef010cbdcc31"), alt: "サーバールーム" },
    href: `${GITHUB}/react-next-portfolio`,
    linkLabel: "View on GitHub →",
  },
  {
    id: "microsoft-project",
    num: "04",
    title: "Microsoft Project",
    jp: "Microsoft 企業プロジェクトへの参加",
    description: "Microsoftとの企業プロジェクトに参加しました。",
    tags: ["Company Project"],
    photo: { src: unsplash("photo-1451187580459-43490279c0fa"), alt: "ネットワークでつながる地球" },
  },
];

export const stats = [
  { value: String(projects.length), label: "Works" },
  { value: "2", label: "Main languages" },
  { value: "1", label: "Live AI demo" },
] as const;

export const quote = {
  lead: "良いAIは、",
  strong: "目立たない。",
  rest: "使う人の時間を、静かに取り戻す。",
  cite: "MY DESIGN PRINCIPLE",
  ghost: "ARTIFICIAL INTELLIGENCE — HUMAN CENTERED —",
};

export const skillWords = [
  "TypeScript",
  "React",
  "Next.js",
  "Gemini API",
  "Python",
  "OpenCV",
  "NumPy",
  "Pillow",
] as const;

export const skills = [
  {
    no: "01",
    title: "Web Frontend",
    text: "React・Next.js・TypeScriptで、読みやすさとレスポンシブを大切にした画面をつくる。",
  },
  {
    no: "02",
    title: "Generative AI",
    text: "Gemini APIを使い、APIキーをサーバー側だけで扱う形で、AIとの対話体験を設計する。",
  },
  {
    no: "03",
    title: "Python & Vision",
    text: "OpenCV・NumPy・Pillowで画像処理プログラムを書き、保存失敗の検知など例外処理まで整える。",
  },
] as const;

export const experience = [
  {
    period: "Now",
    title: "Next.js Portfolio",
    org: "Personal project",
    text: "このサイトを設計・実装。Gemini APIを使ったLabページも公開しています。",
  },
  {
    period: "Project",
    title: "Microsoft 企業プロジェクト",
    org: "Company project",
    text: "Microsoftとの企業プロジェクトに参加しました。",
  },
  {
    period: "Build",
    title: "展示サイト「時々 命音」",
    org: "Course assignment",
    text: "紹介・100の質問・小説閲覧をHTMLで制作し、読みやすさとレスポンシブ対応を改善しました。",
  },
  {
    period: "Study",
    title: "スーパーAIエンジニア専攻",
    org: "Student",
    text: "Web基礎、UI/UX基礎、Python基礎を学んでいます。",
  },
] as const;
