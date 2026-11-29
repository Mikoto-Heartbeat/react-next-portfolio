// Gemini API の疎通確認。Next.js を介さず、エラーをそのまま表示する。
// 使い方: node --env-file=.env.local scripts/check-gemini.mjs
import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;
const model = process.env.GEMINI_MODEL ?? "gemini-4-hydrogen";

if (!apiKey) {
  console.error("✗ GEMINI_API_KEY が読み込めていません。.env.local を確認してください。");
  process.exit(1);
}
// キーの中身は表示しない。形式の確認だけ行う。
console.log(`キー: ${apiKey.length}文字 / 先頭 "${apiKey.slice(0, 4)}" / ASCIIのみ: ${/^[\x21-\x7e]+$/.test(apiKey)}`);
console.log(`モデル: ${model}\n`);

const ai = new GoogleGenAI({ apiKey });

function show(label, e) {
  console.error(`✗ ${label}`);
  console.error(`  status: ${e?.status ?? e?.code ?? "?"}`);
  console.error(`  message: ${e?.message ?? e}\n`);
}

// 1. キーが有効か・このキーで使えるモデルは何か
try {
  const names = [];
  for await (const m of await ai.models.list()) names.push(m.name);
  console.log(`✓ キーは有効です（モデル ${names.length} 件）`);
  const gemini4 = names.filter((n) => n.includes("gemini-4"));
  console.log(`  gemini-4 系: ${gemini4.length ? gemini4.join(", ") : "なし"}`);
  console.log(
    `  ${model} が一覧に: ${names.some((n) => n.endsWith(`/${model}`)) ? "あり" : "なし（モデル名が違うか、このキーでは使えません）"}\n`,
  );
} catch (e) {
  show("キーの確認に失敗（キーが無効、APIが無効、または地域制限）", e);
}

// 2. 実際に route.ts と同じ形式で呼ぶ
for (const level of ["low", "minimal"]) {
  try {
    const r = await ai.interactions.create({
      model,
      system_instruction: "短く日本語で答えてください。",
      input: "こんにちは",
      generation_config: { max_output_tokens: 2048, thinking_level: level },
      store: false,
    });
    const text = r.output_text?.trim() ?? "";
    console.log(`✓ thinking_level="${level}": ${text ? `応答あり → ${text.slice(0, 60)}` : `応答が空（status: ${r.status}）`}\n`);
  } catch (e) {
    show(`thinking_level="${level}" で失敗`, e);
  }
}
