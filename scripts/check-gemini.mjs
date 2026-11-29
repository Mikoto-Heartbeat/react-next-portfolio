// Gemini API の疎通確認。Next.js を介さず、エラーをそのまま表示する。
// 使い方: node --env-file=.env.local scripts/check-gemini.mjs
import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;
const DEFAULT_MODELS = ["gemini-3.5-flash-lite", "gemini-3.7-flash", "gemini-4-hydrogen"];
const listed = (process.env.GEMINI_MODELS ?? "").split(",").map((s) => s.trim()).filter(Boolean);
const first = process.env.GEMINI_MODEL?.trim();
const models = listed.length
  ? listed
  : first
    ? [first, ...DEFAULT_MODELS.filter((m) => m !== first)]
    : DEFAULT_MODELS;

if (!apiKey) {
  console.error("✗ GEMINI_API_KEY が読み込めていません。.env.local を確認してください。");
  process.exit(1);
}
// キーの中身は表示しない。形式の確認だけ行う。
console.log(`キー: ${apiKey.length}文字 / 先頭 "${apiKey.slice(0, 4)}" / ASCIIのみ: ${/^[\x21-\x7e]+$/.test(apiKey)}`);
console.log(`モデルの順番: ${models.join(" → ")}\n`);

const ai = new GoogleGenAI({ apiKey });

function show(label, e) {
  console.error(`✗ ${label}`);
  console.error(`  status: ${e?.status ?? e?.code ?? "?"}`);
  console.error(`  message: ${e?.message ?? e}\n`);
}

// 1. キーが有効か・このキーで使えるモデルは何か
let available = [];
try {
  for await (const m of await ai.models.list()) available.push(m.name);
  console.log(`✓ キーは有効です（モデル ${available.length} 件）\n`);
} catch (e) {
  show("キーの確認に失敗（キーが無効、APIが無効、または地域制限）", e);
}

// 2. 順番どおりに、route.ts と同じ形式（JSON出力・思考low）で呼び、かかった時間を測る
//    各モデルで1リクエスト消費します。
const schema = {
  type: "object",
  properties: {
    reply: { type: "string" },
    summary: { type: "string" },
    values: { type: "array", items: { type: "string" } },
  },
  required: ["reply", "summary", "values"],
};
const levels = (process.env.CHECK_LEVELS ?? "low").split(",").map((s) => s.trim());

for (const model of models) {
  if (available.length && !available.some((n) => n.endsWith(`/${model}`))) {
    console.error(`✗ ${model}: このキーのモデル一覧にありません（名前が違うか、使えません）\n`);
    continue;
  }
  for (const level of levels) {
    const t0 = Date.now();
    try {
      const r = await ai.interactions.create({
        model,
        system_instruction:
          "あなたは1年後の本人です。日本語2〜4文で静かに返信し、日記の要約(400字以内)と価値観(最大5個)も更新してください。",
        input: "今日は発表の準備で遅くまで残った。うまく話せるか不安だけど、少し楽しくもあった。",
        generation_config: { max_output_tokens: 3000, thinking_level: level },
        response_format: { type: "text", mime_type: "application/json", schema },
        store: false,
      }, { timeout_ms: 60_000, retries: { strategy: "none" } }); // route.ts と同じく自動再試行なし
      const ms = Date.now() - t0;
      const text = r.output_text?.trim() ?? "";
      console.log(
        `${text ? "✓" : "✗"} ${model} [思考:${level}]: ${(ms / 1000).toFixed(1)}秒 ${text ? "" : `応答が空（status: ${r.status}）`}`,
      );
    } catch (e) {
      console.error(`✗ ${model} [思考:${level}]: ${((Date.now() - t0) / 1000).toFixed(1)}秒で失敗`);
      show(`${model} [思考:${level}]`, e);
    }
  }
}
