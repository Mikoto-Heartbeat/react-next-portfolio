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
  name: "Aoi Yamada",
  nameJa: "山田 蒼",
  role: "AI Engineer",
  year: "2026",
  heroLead:
    "スーパーAIエンジニア専攻 中村命音。LLM・マルチモーダル・MLOpsを軸に、研究のアイデアを“毎日使えるプロダクト”へ仕上げています。",
  email: "hello@example.com",
  socials: [
    { label: "GITHUB", href: "#" },
    { label: "X / TWITTER", href: "#" },
    { label: "LINKEDIN", href: "#" },
    { label: "ZENN", href: "#" },
  ],
} as const;

export const navItems = [
  { href: "#about", label: "About" },
  { href: "#works", label: "Works" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "/lab", label: "Lab" },
] as const;

export const aboutParagraphs = [
  "大学院で自然言語処理を研究したのち、スタートアップとメガベンチャーでLLMアプリケーションの開発に従事。PoCで終わらせず、本番環境で長く愛されるAIシステムを作ることが得意です。",
  "最近は、RAG基盤の評価設計、音声・画像を組み合わせたエージェント、そして推論コストの最適化に取り組んでいます。",
];

export const stats = [
  { value: "6+", label: "Years in ML" },
  { value: "20+", label: "Models shipped" },
  { value: "3", label: "Papers & talks" },
] as const;

export type Project = {
  id: string;
  num: string;
  title: string;
  jp: string;
  description: string;
  tags: string[];
  photo: Photo;
  href: string;
};

export const projects: Project[] = [
  {
    id: "kaze",
    num: "01",
    title: "Kaze",
    jp: "社内ナレッジ検索RAG基盤",
    description:
      "10万件超のドキュメントを対象にした社内向け検索・回答システム。ハイブリッド検索と自動評価パイプラインで、回答の正確性を継続的に改善。",
    tags: ["LLM", "RAG", "pgvector", "FastAPI"],
    photo: { src: unsplash("photo-1677442136019-21780ecad995"), alt: "AIのイメージ" },
    href: "#",
  },
  {
    id: "umi",
    num: "02",
    title: "Umi",
    jp: "多言語・音声エージェント",
    description:
      "音声認識から応答生成、音声合成までを300ms台で返すリアルタイム対話エージェント。日英中の切り替えにも自然に対応します。",
    tags: ["Whisper", "Streaming LLM", "WebRTC", "TTS"],
    photo: { src: unsplash("photo-1485827404703-89b55fcc595e"), alt: "ロボットのイメージ" },
    href: "#",
  },
  {
    id: "sango",
    num: "03",
    title: "Sango",
    jp: "製造ライン向け異常検知",
    description:
      "エッジデバイス上で動く軽量な異常検知モデル。蒸留と量子化で推論を従来比4倍に高速化し、誤検知率を大きく削減しました。",
    tags: ["PyTorch", "ONNX", "Edge AI", "MLOps"],
    photo: { src: unsplash("photo-1558494949-ef010cbdcc31"), alt: "サーバールーム" },
    href: "#",
  },
];

export const quote = {
  lead: "良いAIは、",
  strong: "目立たない。",
  rest: "使う人の時間を、静かに取り戻す。",
  cite: "MY DESIGN PRINCIPLE",
  ghost: "ARTIFICIAL INTELLIGENCE — HUMAN CENTERED —",
};

export const skillWords = [
  "Python",
  "PyTorch",
  "LangChain",
  "Transformers",
  "CUDA",
  "Kubernetes",
  "TypeScript",
  "Ray",
] as const;

export const skills = [
  {
    no: "01",
    title: "LLM & Agents",
    text: "プロンプト設計、ファインチューニング、ツール呼び出し、評価基盤の構築まで一貫して担当。",
  },
  {
    no: "02",
    title: "Multimodal",
    text: "音声・画像・テキストを組み合わせた推論。リアルタイム処理と低レイテンシ設計が得意。",
  },
  {
    no: "03",
    title: "MLOps",
    text: "学習・デプロイ・監視の自動化。GPUコスト最適化と再現性のあるパイプラインを整備。",
  },
] as const;

export const experience = [
  {
    period: "2024 — Now",
    title: "Senior AI Engineer",
    org: "Company A",
    text: "LLMプロダクトのテックリード。RAG基盤とエージェント開発を主導し、チーム8名を牽引。",
  },
  {
    period: "2021 — 2024",
    title: "Machine Learning Engineer",
    org: "Company B",
    text: "音声認識と異常検知モデルの研究開発から本番運用まで担当。推論コストを60%削減。",
  },
  {
    period: "2019 — 2021",
    title: "M.Sc. in Computer Science",
    org: "University of Kyoto",
    text: "自然言語処理を専攻。国際会議での発表、オープンソースへのコントリビュートを実施。",
  },
] as const;
