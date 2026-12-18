"use client";

import { useEffect, useState } from "react";

const greetings = [
  "Wassup?",
  "Hey there!",
  "Yo, yo!",
  "Howdy!",
  "Hello, world!",
  "Halo!",
  "Sup?",
  "What's good?",
];

// Match current Jakarta hour against the last threshold that does not exceed it.
const moods: [number, string, boolean][] = [
  [0, "dreaming in TypeScript.", false],
  [4, "sleeping, do not deploy.", false],
  [7, "booting up, need coffee.", true],
  [9, "pretending to be productive.", true],
  [12, "hunting for nasi gudeg.", true],
  [13, "fighting a post-lunch coma.", true],
  [16, "fixing bugs I made this morning.", true],
  [19, "eating at angkringan.", true],
  [21, "pushing one more commit, I swear.", true],
  [23, "supposed to be asleep.", true],
];

const timeFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Jakarta",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

function getStatusSnapshot() {
  const time = timeFormatter.format(new Date());
  const hour = Number(time.slice(0, 2));
  const match = [...moods].reverse().find(([from]) => from <= hour) ?? moods[0];
  return { time: `${time} WIB`, label: match[1], awake: match[2] };
}

export function WibHeroStatus() {
  const [greeting, setGreeting] = useState("Wassup?");
  const [status, setStatus] = useState({
    time: "WIB",
    label: "probably coding.",
    awake: true,
  });

  useEffect(() => {
    setGreeting(greetings[Math.floor(Math.random() * greetings.length)]);
    setStatus(getStatusSnapshot());
    const interval = setInterval(() => setStatus(getStatusSnapshot()), 30_000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <p className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-full bg-[var(--bg-card)] px-3.5 py-1.5 font-code text-xs text-[var(--ink-secondary)]">
        <span
          aria-hidden="true"
          className={`inline-block size-2 shrink-0 rounded-full ${
            status.awake ? "bg-emerald-400" : "bg-[var(--ink-tertiary)]"
          }`}
        />
        <span>{status.time}</span>
        <span aria-hidden="true">&middot;</span>
        <span>Right now I&apos;m {status.label}</span>
      </p>

      <h1 className="type-hero mt-6 text-[var(--ink-primary)]">
        <span>{greeting}</span>{" "}
        <span className="animate-wave" aria-hidden="true">
          👋🏼
        </span>
      </h1>
    </>
  );
}
