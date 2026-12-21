"use client";

import { useEffect, useState } from "react";

const ENDPOINT =
  process.env.NEXT_PUBLIC_LOOP_WALKER_MODERATION ??
  "https://vinscnfdmtejlytmhtqp.supabase.co/functions/v1/moderation";

type Case = {
  kind: "post" | "comment";
  excerpt: string;
  poster: string | null;
  reports: number;
  created: string;
  decided: string | null;
  decision: string | null;
  author_posts: number;
  author_banned: boolean;
};

const CHOICES = {
  keep: {
    label: "Keep it",
    detail: "The reports are cleared and it shows again.",
  },
  remove: {
    label: "Remove it",
    detail: "Deletes this content. The author can keep posting.",
  },
  ban: {
    label: "Remove and ban the author",
    detail:
      "Deletes all of the author's posts and comments and stops them posting.",
  },
} as const;
type Choice = keyof typeof CHOICES;

const box = (on: boolean) => ({
  padding: 16,
  borderRadius: 12,
  border: on ? "2px solid #0F1A15" : "1px solid #d9ddd8",
  background: "#fff",
});
const primary = (danger: boolean) => ({
  padding: "8px 16px",
  borderRadius: 999,
  border: "none",
  color: "#fff",
  background: danger ? "#D2392C" : "#0F1A15",
  fontWeight: 600,
  cursor: "pointer",
});
const secondary = {
  padding: "8px 16px",
  borderRadius: 999,
  border: "1px solid #d9ddd8",
  background: "#fff",
  cursor: "pointer",
};

async function call(body: object) {
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error ?? "failed");
  return data;
}

export function Moderate() {
  const [token, setToken] = useState<string | null>(null);
  const [item, setItem] = useState<Case | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<Choice | null>(null);
  const [picked, setPicked] = useState<Choice | null>(null);

  useEffect(() => {
    void (async () => {
      const t = new URLSearchParams(window.location.hash.slice(1)).get("t");
      setToken(t);
      if (!t) return setError("This page opens from a report email.");
      try {
        setItem(await call({ action: "view", token: t }));
      } catch (e) {
        setError(
          (e as Error).message === "invalid link"
            ? "This link is not valid."
            : "Could not load the report.",
        );
      }
    })();
  }, []);

  async function decide(choice: Choice) {
    if (!token || busy) return;
    setBusy(true);
    try {
      await call({ action: "decide", token, choice });
      setDone(choice);
    } catch (e) {
      setError(
        (e as Error).message === "already decided"
          ? "This report was already decided."
          : "That did not work. Try again.",
      );
    } finally {
      setBusy(false);
    }
  }

  if (error) return <p>{error}</p>;
  if (!item) return <p>Loading…</p>;
  return (
    <>
      <p className="meta">
        Loop Walker {item.kind} · {item.reports} report
        {item.reports === 1 ? "" : "s"} · opened{" "}
        {new Date(item.created).toLocaleString()}
      </p>
      {item.poster ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={"data:image/jpeg;base64," + item.poster}
          alt="Reported walk photo"
          style={{ maxWidth: 320, borderRadius: 12 }}
        />
      ) : null}
      <blockquote>{item.excerpt}</blockquote>
      <p className="meta">
        The author has {item.author_posts} post
        {item.author_posts === 1 ? "" : "s"}
        {item.author_banned ? " and is banned" : ""}.
      </p>
      {done || item.decided ? (
        <p>
          <strong>Decided:</strong>{" "}
          {CHOICES[(done ?? item.decision) as Choice]?.label ?? item.decision}.
        </p>
      ) : (
        <div style={{ display: "grid", gap: 12, maxWidth: 520 }}>
          {(Object.keys(CHOICES) as Choice[]).map((c) => (
            <div key={c} style={box(picked === c)}>
              <button
                type="button"
                disabled={busy}
                aria-pressed={picked === c}
                onClick={() => setPicked(c)}
                style={{
                  all: "unset",
                  cursor: "pointer",
                  display: "block",
                  width: "100%",
                }}
              >
                <strong>{CHOICES[c].label}</strong>
                <br />
                <span className="meta">{CHOICES[c].detail}</span>
              </button>
              {picked === c ? (
                <p style={{ margin: "12px 0 0", display: "flex", gap: 8 }}>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => void decide(c)}
                    style={primary(c === "ban")}
                  >
                    {busy ? "Working…" : "Confirm"}
                  </button>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => setPicked(null)}
                    style={secondary}
                  >
                    Cancel
                  </button>
                </p>
              ) : null}
            </div>
          ))}
        </div>
      )}
    </>
  );
}
