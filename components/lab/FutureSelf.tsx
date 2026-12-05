"use client";

import {
  useMemo,
  useState,
  useSyncExternalStore,
  type FormEvent,
} from "react";
import { ArrowRight } from "lucide-react";
import { animalOf, toBirthday } from "@/lib/animals";
import {
  MAX_MESSAGE,
  MAX_NAME,
  cleanName,
  emptyMemory,
  stageOf,
  type Memory,
  type Profile,
  type Stored,
  type Turn,
} from "@/lib/futureSelf";
import styles from "./FutureSelf.module.css";

const KEY = "future-self:v1";
const EVENT = "future-self:change";
let fallback = ""; // localStorage が使えない時のための、ページ内だけの保存先

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(EVENT, callback);
  };
}

function getSnapshot() {
  try {
    return window.localStorage.getItem(KEY) ?? fallback;
  } catch {
    return fallback;
  }
}

function getServerSnapshot() {
  return "";
}

function persist(data: Stored) {
  const json = JSON.stringify(data);
  fallback = json;
  try {
    window.localStorage.setItem(KEY, json);
  } catch {
    // 保存できなくても、このページを開いている間は動く
  }
  window.dispatchEvent(new Event(EVENT));
}

function parse(raw: string): Stored {
  try {
    const data = JSON.parse(raw) as Partial<Stored>;
    if (data && data.memory && Array.isArray(data.turns)) {
      return {
        memory: { ...emptyMemory, ...data.memory },
        turns: data.turns,
        profile: parseProfile(data.profile),
      };
    }
  } catch {
    // 空・壊れたデータは初期状態として扱う
  }
  return { memory: emptyMemory, turns: [], profile: null };
}

function parseProfile(input: unknown): Profile | null {
  const p = (input ?? {}) as Partial<Profile>;
  if (typeof p.birthday !== "string" || !animalOf(p.birthday)) return null;
  return { name: cleanName(p.name), birthday: p.birthday };
}

function ProfileCard({
  profile,
  onSave,
}: {
  profile: Profile | null;
  onSave: (profile: Profile) => void;
}) {
  const animal = profile ? animalOf(profile.birthday) : null;
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState("");
  const [month, setMonth] = useState(0);
  const [day, setDay] = useState(0);
  const [error, setError] = useState("");

  function startEdit() {
    setName(profile?.name ?? "");
    setMonth(profile ? Number(profile.birthday.slice(0, 2)) : 0);
    setDay(profile ? Number(profile.birthday.slice(3)) : 0);
    setError("");
    setEditing(true);
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    const birthday = toBirthday(month, day);
    if (!birthday) {
      setError("誕生日の月と日を、実在する日付で選んでください。");
      return;
    }
    onSave({ name: cleanName(name), birthday });
    setEditing(false);
  }

  if (profile && animal && !editing) {
    return (
      <div className={styles.card}>
        <div className="eyebrow">Animal</div>
        <div className={styles.stage}>{animal.name}</div>
        <p className={styles.small}>
          {profile.name ? `${profile.name}さんの` : ""}動物タイプ。{animal.trait}
        </p>
        <button type="button" onClick={startEdit} className={styles.mini}>
          名前・誕生日を変更
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className={styles.card}>
      <div className="eyebrow">Animal</div>
      <p className={styles.small}>
        名前と誕生日（月・日だけ）から、あなたの動物タイプを決めます。未来の自分の「最初の手がかり」になります。入力は任意です。
      </p>
      <div className={styles.fields}>
        <label>
          <span>名前（ニックネーム可）</span>
          <input
            type="text"
            value={name}
            maxLength={MAX_NAME}
            onChange={(e) => setName(e.target.value)}
            className={styles.input}
            autoComplete="off"
          />
        </label>
        <div className={styles.row}>
          <label>
            <span>誕生月</span>
            <select
              value={month}
              onChange={(e) => setMonth(Number(e.target.value))}
              className={styles.input}
            >
              <option value={0}>--</option>
              {Array.from({ length: 12 }, (_, i) => (
                <option key={i + 1} value={i + 1}>
                  {i + 1}月
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>誕生日</span>
            <select
              value={day}
              onChange={(e) => setDay(Number(e.target.value))}
              className={styles.input}
            >
              <option value={0}>--</option>
              {Array.from({ length: 31 }, (_, i) => (
                <option key={i + 1} value={i + 1}>
                  {i + 1}日
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>
      {error ? (
        <p role="alert" className={styles.error}>
          {error}
        </p>
      ) : null}
      <div className={styles.buttons}>
        <button type="submit" className={styles.mini} data-primary="true">
          決める
        </button>
        {profile ? (
          <button type="button" onClick={() => setEditing(false)} className={styles.mini}>
            やめる
          </button>
        ) : null}
      </div>
    </form>
  );
}

const examples = [
  "今日、学校の発表で全然話せなかった。",
  "新しい技術の勉強を始めたけど、周りに追いつけている気がしない。",
  "友だちに頼まれた作業を断れなくて、また夜更かししてしまった。",
];

export function FutureSelf() {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const { memory, turns, profile } = useMemo(() => parse(raw), [raw]);
  const stage = stageOf(memory.count);

  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    const message = text.trim();
    if (!message || loading) return;

    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/future-self", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message,
          memory,
          recent: turns.slice(-4).map(({ text, reply }) => ({ text, reply })),
          // 誕生日そのものは送らず、名前と動物タイプのidだけを送る
          profile: profile
            ? { name: profile.name, animalId: animalOf(profile.birthday)?.id }
            : undefined,
        }),
      });
      const data = (await res.json()) as {
        reply?: string;
        memory?: Memory;
        error?: string;
      };
      if (!res.ok || !data.reply || !data.memory) {
        throw new Error(data.error ?? "うまく返信できませんでした。");
      }
      const turn: Turn = {
        id: crypto.randomUUID(),
        at: Date.now(),
        text: message,
        reply: data.reply,
      };
      persist({ memory: data.memory, turns: [...turns, turn].slice(-50), profile });
      setText("");
    } catch (e) {
      setError(e instanceof Error ? e.message : "通信に失敗しました。");
    } finally {
      setLoading(false);
    }
  }

  function reset() {
    if (window.confirm("これまでの記録、名前・誕生日、未来の自分の人格をすべて消します。よろしいですか？")) {
      persist({ memory: emptyMemory, turns: [], profile: null });
    }
  }

  const shown = [...turns].reverse();

  return (
    <div className={styles.layout}>
      <div className={styles.main}>
        <form onSubmit={onSubmit} className={styles.form}>
          <label htmlFor="today" className={styles.label}>
            今日の出来事や悩みを書いてください
          </label>
          <textarea
            id="today"
            value={text}
            onChange={(e) => setText(e.target.value)}
            maxLength={MAX_MESSAGE}
            rows={4}
            placeholder="例：今日、学校の発表で全然話せなかった。"
            className={styles.textarea}
          />
          <div className={styles.examples}>
            {examples.map((ex) => (
              <button key={ex} type="button" onClick={() => setText(ex)}>
                {ex}
              </button>
            ))}
          </div>
          <div className={styles.actions}>
            <span className={styles.count}>
              {text.length} / {MAX_MESSAGE}
            </span>
            <button
              type="submit"
              className={styles.send}
              disabled={loading || !text.trim()}
            >
              {loading ? (
                "1年後から届いています…"
              ) : (
                <>
                  1年後の自分に送る <ArrowRight size={16} aria-hidden="true" />
                </>
              )}
            </button>
          </div>
          {error ? (
            <p role="alert" className={styles.error}>
              {error}
            </p>
          ) : null}
        </form>

        <ol className={styles.thread} aria-live="polite">
          {shown.length === 0 ? (
            <li className={styles.empty}>
              まだ記録はありません。最初の一通を書いてみてください。
            </li>
          ) : null}
          {shown.map((turn) => (
            <li key={turn.id} className={styles.turn}>
              <time className={styles.time}>
                {new Date(turn.at).toLocaleString("ja-JP", {
                  month: "numeric",
                  day: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </time>
              <p className={styles.me}>{turn.text}</p>
              <div className={styles.future}>
                <span>1年後の自分</span>
                <p>{turn.reply}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <aside className={styles.side} aria-label="未来の自分の記憶">
        <ProfileCard
          profile={profile ?? null}
          onSave={(next) => persist({ memory, turns, profile: next })}
        />

        <div className={styles.card}>
          <div className="eyebrow">Persona</div>
          <div className={styles.stage}>{stage.label}</div>
          <div className={styles.meter} aria-hidden="true">
            {[0, 1, 2, 3].map((i) => (
              <i key={i} data-on={i <= stage.level ? "true" : undefined} />
            ))}
          </div>
          <p className={styles.small}>記録 {memory.count} 件</p>
        </div>

        <div className={styles.card}>
          <div className="eyebrow">Values</div>
          {memory.values.length ? (
            <div className={styles.chips}>
              {memory.values.map((v) => (
                <span key={v}>{v}</span>
              ))}
            </div>
          ) : (
            <p className={styles.small}>書くほど、あなたの大切にしていることが見えてきます。</p>
          )}
        </div>

        <div className={styles.card}>
          <div className="eyebrow">Memory</div>
          <p className={styles.small}>
            {memory.summary || "過去ログの要約がここに溜まっていきます。"}
          </p>
        </div>

        <button type="button" onClick={reset} className={styles.reset}>
          記録をすべて消す
        </button>
        <p className={styles.note}>
          記録・名前・誕生日はこのブラウザに保存されます。入力した文章、過去の要約、名前、動物タイプは、返信生成のためGoogle Gemini APIに送信されます（誕生日そのものは送信しません）。動物タイプはこのサイト独自の遊びの診断で、科学的な根拠はありません。個人情報や機密情報は入力しないでください。
        </p>
      </aside>
    </div>
  );
}
