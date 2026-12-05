// 自分の内容に書き換えるのは、基本的にこのファイルだけです。
// 写真は Unsplash の写真ID（photo-...）を差し替えるだけで変えられます。

const unsplash = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=2400&q=80`;

export type Photo = { src: string; alt: string };

export const photos = {
  hero: { src: unsplash("photo-1507525428034-b723cf961d3e"), alt: "ターコイズブルーの海" },
  circuit: { src: unsplash("photo-1518770660439-4636190af475"), alt: "回路基板のクローズアップ" },
  portrait: { src: unsplash("photo-1500648767791-00dcc994a43e"), alt: "ポートレート" },
  globe: { src: unsplash("photo-1451187580459-43490279c0fa"), alt: "ネットワークでつながる地球" },
} satisfies Record<string, Photo>;

export const profile = {
  name: "Mikoto Nakamura",
  nameJa: "中村 命音",
  role: "AI Engineer",
  year: "2026",
  heroLead:
    "スーパーAIエンジニア専攻 中村命音。気になったら挑戦し、始めたら止まらない。苦手からは目をそらさない。正面から向き合い、自分に合うやり方を手でつくって、乗り越えてきました。",
  email: "ktc26a31k0003@edu.kyoto-tech.ac.jp",
  socials: [
    { label: "GITHUB", href: "https://github.com/Mikoto-Heartbeat" },
  ],
} as const;

// サイトのページ（ルート）。LiquidNav と遷移演出がこの並びを使う
export const navItems = [
  { href: "/", label: "Home" },
  { href: "/traits", label: "Traits" },
  { href: "/works", label: "Selected Works" },
  { href: "/skills", label: "Skills" },
  { href: "/activities", label: "Activities" },
  { href: "/contact", label: "Contact" },
] as const;

export type NavHref = (typeof navItems)[number]["href"];

export const aboutParagraphs = [
  "京都デザイン&テクノロジー専門学校で、AIエンジニアを目指して学んでいます。企業プロジェクト、自作アプリ、学校行事と、気になったものにはまず手を挙げるタイプです。",
  "一度集中すると止まらない反面、予定やタスクの管理は大の苦手。だからこそ目をそらさず、苦手と正面から向き合ってきました。自分が続けられる仕組みを考え、管理アプリを作り、やり方そのものを変えて乗り越える。弱点も、つくる理由になると思っています。",
];

export const stats = [
  { value: "2", label: "企業PJ" },
  { value: "3", label: "自作アプリ" },
  { value: "2", label: "学校行事" },
] as const;

// 人柄の4つの特徴。evidence に Works の作品 id を入れると、カードから該当作品へ飛べます。
export type TraitId = "challenge" | "focus" | "manage" | "curiosity";

export type Trait = {
  id: TraitId;
  no: string;
  name: string;
  en: string;
  text: string;
  evidence: string[];
};

// ケーススタディ（Works のパネルで「課題 → 工夫 → 結果」の順に表示）
export type CaseStudy = {
  challenge: string;
  approach: string;
  result: string;
};

export type Project = {
  id: string;
  num: string;
  title: string;
  jp: string;
  description: string;
  tags: string[];
  traits: TraitId[];
  photo: Photo;
  caseStudy: CaseStudy;
  // パネル内に埋め込む体験デモ（"future-self" = 未来の自分と話す）
  demo?: "future-self";
};

export const projects: Project[] = [
  {
    id: "microsoft",
    num: "01",
    title: "Microsoft企業プロジェクト",
    jp: "薬の読み上げアシスト",
    description:
      "薬のパッケージをカメラで読み取り、名前や飲み方を音声で読み上げるアプリ。目が見えにくい人でも、自分で薬を確かめられることを目指しました。",
    tags: ["Azure Speech", "画像認識", "アクセシビリティ"],
    traits: ["challenge", "curiosity"],
    photo: { src: unsplash("photo-1584308666744-24d5c474f2ae"), alt: "薬のシート" },
    caseStudy: {
      challenge: "目が見えにくい人は、薬の名前や飲み方を一人で確かめるのが難しい。",
      approach: "カメラでパッケージを読み取り、Azure Speech で名前と飲み方を音声にして返す流れを組み立てました。",
      result: "画面を見なくても、手元の薬を自分で確かめられるアプリとして形にしました。",
    },
  },
  {
    id: "nke",
    num: "02",
    title: "NKE企業プロジェクト",
    jp: "育児 × 人工筋肉",
    description:
      "人工筋肉の技術を、子育ての負担を軽くするために使えないか。触ったことのない分野でしたが、調べて試すところから企画を形にしました。",
    tags: ["人工筋肉", "プロトタイピング", "企画"],
    traits: ["challenge", "curiosity"],
    photo: { src: unsplash("photo-1476703993599-0035a21b17a9"), alt: "母と子ども" },
    caseStudy: {
      challenge: "人工筋肉は触ったことのない分野。子育てのどの負担に使えるのかも分からない状態から始まりました。",
      approach: "まず技術を調べて試し、子育ての場面と一つずつ照らし合わせて、使いどころを絞り込みました。",
      result: "「育児 × 人工筋肉」の企画として、提案できる形までまとめきりました。",
    },
  },
  {
    id: "dia",
    num: "03",
    title: "Quick Diaries",
    jp: "クイックダイアリーズ — 管理・継続サポートアプリ",
    description:
      "予定やタスクの管理が苦手な自分のために作った、続けることを支える管理アプリ。自分が使い続けられるかどうかを基準に改善しています。",
    tags: ["Next.js", "TypeScript", "生成AI"],
    traits: ["manage", "focus"],
    photo: { src: unsplash("photo-1484480974693-6ca0a78fb36b"), alt: "チェックリスト" },
    caseStudy: {
      challenge: "予定やタスクの管理が苦手で、どんな管理方法も続かなかった。",
      approach: "苦手な自分を基準にして、記録の手間を最小限にし、毎日開ける軽さを優先して作りました。",
      result: "自分が使い続けられることを物差しに、今も改善を重ねています。",
    },
  },
  {
    id: "review-quest",
    num: "04",
    title: "復習クエスト",
    jp: "復習をゲームにする学習アプリ",
    description:
      "後回しにしがちな復習を、クエスト形式で進められるようにした学習アプリ。気づけば作り込みに没頭していた一作です。",
    tags: ["React", "ゲーミフィケーション", "学習支援"],
    traits: ["manage", "focus"],
    photo: { src: unsplash("photo-1434030216411-0b793f4b4173"), alt: "勉強するノート" },
    caseStudy: {
      challenge: "復習はつい後回しになり、気づくと忘れてしまう。",
      approach: "復習をクエストに置き換え、進めるほど達成感が得られるゲームの仕組みを取り入れました。",
      result: "後回しにしがちな復習に、自分から手を伸ばせる学習アプリになりました。",
    },
  },
  {
    id: "lost-archive",
    num: "05",
    title: "ロストアーカイブ",
    jp: "セキュリティ謎解きゲーム",
    description:
      "セキュリティの知識を、謎解きとして遊びながら学べるゲーム。興味から調べ始めたら止まらなくなり、そのまま作品になりました。",
    tags: ["セキュリティ", "ゲーム制作", "謎解き"],
    traits: ["curiosity", "focus"],
    photo: { src: unsplash("photo-1526374965328-7f61d4dc18c5"), alt: "緑のコードの雨" },
    caseStudy: {
      challenge: "セキュリティの知識は大事なのに、教科書的に学ぶと続かない。",
      approach: "攻撃の手口や守り方を謎解きの仕掛けに落とし込み、遊びながら気づける構成にしました。",
      result: "興味から調べ始めたテーマを、人に遊んでもらえるゲーム作品として完成させました。",
    },
  },
  {
    id: "web-portfolio",
    num: "06",
    title: "Web基礎 ポートフォリオ",
    jp: "ポートフォリオサイト制作（授業課題）",
    description:
      "僕はどんな人間なのか。それを知ってもらう裏付けとして、学校生活での活動を掲載したサイトです。未来の自分と話せる機能には Gemini API を実装しました。",
    tags: ["Next.js", "Gemini API", "GSAP"],
    traits: ["challenge", "focus"],
    photo: { src: unsplash("photo-1518770660439-4636190af475"), alt: "回路基板のクローズアップ" },
    caseStudy: {
      challenge: "作品を並べるだけでは、「どんな人間か」までは伝わらない。",
      approach:
        "学校生活での活動を裏付けとして掲載。未来の自分と話せる機能は Gemini API で実装し、使用者の内面を探るよう指示しました。",
      result: "見るだけでなく、話すことで使用者自身の内面にも触れられるサイトになりました。下で実際に試せます。",
    },
    demo: "future-self",
  },
];

export const traits: Trait[] = [
  {
    id: "challenge",
    no: "01",
    name: "何事にも挑戦する",
    en: "Challenge",
    text: "知らない分野でも、まず手を挙げる。企業プロジェクトも学校行事も、やったことがないから引き受けてきました。",
    evidence: ["microsoft", "nke"],
  },
  {
    id: "focus",
    no: "02",
    name: "過集中",
    en: "Deep Focus",
    text: "一度ハマると、時間を忘れて止まらない。その集中力で、作品を一気に形まで持っていきます。",
    evidence: ["lost-archive", "review-quest"],
  },
  {
    id: "manage",
    no: "03",
    name: "管理が苦手、だから作る",
    en: "Build to Overcome",
    text: "予定やタスクの管理は大の苦手。だからこそ逃げずに向き合い、自分が続けられる管理アプリを作って乗り越えてきました。",
    evidence: ["dia", "review-quest"],
  },
  {
    id: "curiosity",
    no: "04",
    name: "好奇心",
    en: "Curiosity",
    text: "「なんでだろう」から調べ始めて、気づけば作っている。人工筋肉もセキュリティも、入口は好奇心でした。",
    evidence: ["nke", "lost-archive"],
  },
];

// 作品 id → タイトル の引き当て用（Traits カードの根拠表示で使う）
export const projectTitleById: Record<string, string> = Object.fromEntries(
  projects.map((p) => [p.id, p.title]),
);

// 特徴 id → 表示名 の引き当て用（Works の特徴タグで使う）
export const traitNameById: Record<TraitId, string> = Object.fromEntries(
  traits.map((t) => [t.id, t.name]),
) as Record<TraitId, string>;

export const quote = {
  lead: "苦手は、",
  strong: "作って乗り越える。",
  rest: "弱点があるから、つくる理由が生まれる。",
  cite: "MY PRINCIPLE",
  ghost: "CHALLENGE — FOCUS — BUILD — CURIOSITY —",
};

export const skillWords = [
  "Python",
  "TypeScript",
  "React",
  "Next.js",
  "Gemini API",
  "Azure Speech",
  "Data Science",
  "UI/UX",
] as const;

export const skills = [
  {
    no: "01",
    title: "AI × Product",
    text: "Gemini や Azure Speech などのAIを、毎日使えるアプリの機能として組み込みます。",
  },
  {
    no: "02",
    title: "Web Frontend",
    text: "Next.js / React / TypeScript で、動きのある画面からデータの流れまで一人で作ります。",
  },
  {
    no: "03",
    title: "Prototype First",
    text: "まず動くものを作って、自分や周りで使って直す。その繰り返しで形にしていきます。",
  },
] as const;

export const activities = [
  {
    label: "Coursework",
    title: "Web基礎 ポートフォリオサイト制作",
    org: "京都デザイン&テクノロジー専門学校 授業課題",
    text: "僕はどんな人間なのか、それを知ってもらう裏付けとして学校生活での活動を掲載する。未来の自分と話せる機能はGeminiAPIを実装し、使用者の内面を探ることを指示した。",
  },
  {
    label: "Sports Fest",
    title: "スポーツフェス 実行委員",
    org: "京都デザイン&テクノロジー専門学校",
    text: "全体を見渡すことや、議題の選び方に苦労しながらも、最後まで運営をやりきりました。管理の苦手さと正面から向き合った経験です。",
  },
  {
    label: "School Festival",
    title: "文化祭 授業講師",
    org: "京都デザイン&テクノロジー専門学校",
    text: "パスワード管理をテーマにしたセキュリティ授業を4回担当（平均5名）。フィッシングの種明かしパートが特に好評でした。",
  },
] as const;
