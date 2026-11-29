// 誕生日から決まる「動物タイプ」。
// このサイトオリジナルの遊びの診断で、既存の占いとは無関係。科学的な根拠もない。
// 年は使わず、月と日だけで決まる（誕生年はそもそも保存しない）。

export type Animal = {
  id: string;
  name: string;
  /** 性格の傾向。画面にも、AIへの手がかりにも使う。 */
  trait: string;
};

export const ANIMALS: Animal[] = [
  {
    id: "owl",
    name: "フクロウ",
    trait: "物事を一歩引いて観察し、納得するまで考える。言葉数は少ないが、頭の中ではよく考えている。",
  },
  {
    id: "otter",
    name: "カワウソ",
    trait: "好奇心旺盛で、遊び心がある。楽しさを軸に動き、人を巻き込むのが得意。飽きやすい面もある。",
  },
  {
    id: "hedgehog",
    name: "ハリネズミ",
    trait: "慎重で、心を許すまでに時間がかかる。信頼した相手には深く尽くす。自分のペースを崩されるのが苦手。",
  },
  {
    id: "fox",
    name: "キツネ",
    trait: "状況を読むのが上手で、要領がよい。機転が利く反面、本音を見せるのが少し苦手。",
  },
  {
    id: "whale",
    name: "クジラ",
    trait: "おおらかで視野が広い。ゆったり構えて、大きな目標に長く向かい続ける。細かい作業は後回しにしがち。",
  },
  {
    id: "penguin",
    name: "ペンギン",
    trait: "仲間を大切にし、協調性が高い。集団の中で力を発揮する。一人で決めることには不安を感じやすい。",
  },
  {
    id: "hummingbird",
    name: "ハチドリ",
    trait: "小さな行動を休まず積み重ねる。動きが速く、気持ちの切り替えも早い。休むのが少し下手。",
  },
  {
    id: "turtle",
    name: "カメ",
    trait: "自分のペースで着実に進む。粘り強く、続けることが得意。人と比べられると焦りやすい。",
  },
  {
    id: "squirrel",
    name: "リス",
    trait: "準備と蓄えを欠かさない、堅実な心配性。こまやかに気がつくが、一人で抱え込みがち。",
  },
  {
    id: "dolphin",
    name: "イルカ",
    trait: "人の気持ちに敏感で、場を和ませる。共感力が高く、頼まれると断りにくい。",
  },
  {
    id: "eagle",
    name: "ワシ",
    trait: "高い目標を掲げ、全体を見渡して決断する。負けず嫌いで、自分にも厳しい。",
  },
  {
    id: "goat",
    name: "ヤギ",
    trait: "マイペースで頑固。好きなことには驚くほど粘り強く、険しい道も平気で進む。",
  },
];

export function animalById(id: string): Animal | null {
  return ANIMALS.find((a) => a.id === id) ?? null;
}

/** 月・日が実在するなら "MM-DD" を返す（2/29も可。年は扱わない）。 */
export function toBirthday(month: number, day: number): string | null {
  if (!Number.isInteger(month) || !Number.isInteger(day)) return null;
  const d = new Date(Date.UTC(2000, month - 1, day)); // 2000年はうるう年
  if (d.getUTCMonth() !== month - 1 || d.getUTCDate() !== day) return null;
  return `${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

/** "MM-DD" から動物タイプを決める。隣り合う日でもタイプが変わるようにしてある。 */
export function animalOf(birthday: string): Animal | null {
  const m = /^(\d{2})-(\d{2})$/.exec(birthday);
  if (!m) return null;
  const month = Number(m[1]);
  const day = Number(m[2]);
  if (!toBirthday(month, day)) return null;
  return ANIMALS[((month - 1) * 31 + (day - 1)) % ANIMALS.length];
}

/** 記録が増えるほど、占いより本人の言葉を重く扱う。 */
export function animalGuide(level: 0 | 1 | 2 | 3): string {
  switch (level) {
    case 0:
      return "まだ本人の記録がないため、この傾向を最も重要な手がかりにしてよい。ただし断定はしない。";
    case 1:
      return "記録が少ないので、この傾向を主な手がかりにしつつ、本人の言葉から読み取れることを優先して足す。";
    case 2:
      return "この傾向は補助として使う。過去ログと価値観を優先する。";
    default:
      return "この傾向にはほとんど頼らない。本人の言葉と価値観を最優先にする。";
  }
}
