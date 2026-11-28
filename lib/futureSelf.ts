// 「未来の自分」機能で、サーバーとブラウザの両方が使う型と定数。

export type Memory = {
  /** 過去ログを要約した文章（AIが更新） */
  summary: string;
  /** 文章から抽出した「価値観」（AIが更新） */
  values: string[];
  /** これまでに書いた回数 */
  count: number;
};

export type Turn = {
  id: string;
  at: number;
  text: string;
  reply: string;
};

export type Stored = { memory: Memory; turns: Turn[] };

export const emptyMemory: Memory = { summary: "", values: [], count: 0 };

export const MAX_MESSAGE = 800;

export type Stage = { level: 0 | 1 | 2 | 3; label: string; tone: string };

/** 記録が増えるほど、未来の自分は「あなたらしく」なっていく */
export function stageOf(count: number): Stage {
  if (count <= 0)
    return {
      level: 0,
      label: "はじめまして",
      tone: "まだ本人のことをほとんど知らない。短く、やわらかく、手探りで語りかける。断定は避ける。",
    };
  if (count <= 2)
    return {
      level: 1,
      label: "輪郭が見えてきた",
      tone: "いくつかの記録から本人の傾向が見え始めている。過去ログに少しだけ触れてよい。",
    };
  if (count <= 6)
    return {
      level: 2,
      label: "対話できる",
      tone: "過去ログと価値観を踏まえ、以前の悩みとのつながりに触れながら語る。口調も本人の文体に寄せていく。",
    };
  return {
    level: 3,
    label: "あなた自身になった",
    tone: "本人の価値観と言葉づかいを深く内面化している。過去の悩みが今どう変わったかを具体的に語り、本人が気づいていない変化を静かに指摘する。",
  };
}
