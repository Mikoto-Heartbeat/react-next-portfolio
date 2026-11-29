// Gemini API の疎通確認。Next.js を介さず、エラーをそのまま表示する。
// 使い方: node --env-file=.env.local scripts/check-gemini.mjs
import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;
const DEFAULT_MODELS = ["gemini-4-hydrogen", "gemini-3.7-flash", "gemini-3.5-flash-lite"];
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

// 2. 順番どおりに、route.ts と同じ形式で1回ずつ呼ぶ（各モデルで1リクエスト消費します）
for (const model of models) {
  if (available.length && !available.some((n) => n.endsWith(`/${model}`))) {
    console.error(`✗ ${model}: このキーのモデル一覧にありません（名前が違うか、使えません）\n`);
    continue;
  }
  try {
    const r = await ai.interactions.create({
      model,
      system_instruction: "短く日本語で答えてください。",
      input: "こんにちは",
      generation_config: { max_output_tokens: 2048, thinking_level: "low" },
      store: false,
    });
    const text = r.output_text?.trim() ?? "";
    console.log(`✓ ${model}: ${text ? `応答あり → ${text.slice(0, 60)}` : `応答が空（status: ${r.status}）`}\n`);
  } catch (e) {
    show(`${model} で失敗`, e);
  }
}
