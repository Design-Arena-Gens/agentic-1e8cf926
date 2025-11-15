"use client";

import { useMemo, useState } from "react";
import type { Idea, UserProfile } from "../lib/ideas";
import { generateIdeas } from "../lib/ideas";

const INTERESTS: { key: string; label: string }[] = [
  { key: "ai", label: "AI" },
  { key: "education", label: "Education" },
  { key: "finance", label: "Finance" },
  { key: "creator-tools", label: "Creator Tools" },
  { key: "local", label: "Local" },
  { key: "gaming", label: "Gaming" },
  { key: "devtools", label: "Dev Tools" },
  { key: "wellbeing", label: "Wellbeing" },
];

const SKILLS = ["coding", "design", "writing", "marketing"] as const;

type Skill = typeof SKILLS[number];

export default function Page() {
  const [interests, setInterests] = useState<string[]>(["ai", "creator-tools"]);
  const [skills, setSkills] = useState<Skill[]>(["coding", "writing"]);
  const [timePerWeek, setTimePerWeek] = useState<number>(15);
  const [budget, setBudget] = useState<number>(25);
  const [geo, setGeo] = useState<"global" | "local">("global");
  const [ideas, setIdeas] = useState<Idea[] | null>(null);
  const [seed, setSeed] = useState<number>(Date.now());

  useMemo(() => {
    // reseed Math.random in a lightweight way for repeatability per session
    const s = seed % 2147483647;
    let t = s || 1;
    Math.random = function () {
      // xorshift
      t ^= t << 13; t ^= t >> 17; t ^= t << 5; // not cryptographic
      return ((t < 0 ? ~t + 1 : t) % 1000) / 1000;
    } as any;
  }, [seed]);

  function toggle<T extends string>(list: T[], item: T): T[] {
    return list.includes(item) ? (list.filter((i) => i !== item) as T[]) : ([...list, item] as T[]);
  }

  function onGenerate() {
    const profile: UserProfile = {
      interests,
      skills,
      timePerWeekHours: timePerWeek,
      startingBudgetUSD: budget,
      geography: geo,
    };
    const out = generateIdeas(profile, 8);
    setIdeas(out);
  }

  return (
    <div className="container">
      <h1 className="h1">Million-Dollar Solo Idea Generator</h1>
      <p className="sub">Curated, low-competition ideas you can launch solo as a teen. No fluff.</p>

      <div className="grid">
        <section className="card half">
          <label className="label">Interests</label>
          <div className="row">
            {INTERESTS.map(({ key, label }) => (
              <button
                key={key}
                className={`tag ${interests.includes(key) ? "active" : ""}`}
                onClick={() => setInterests((prev) => toggle(prev, key))}
                type="button"
              >
                {label}
              </button>
            ))}
          </div>
        </section>

        <section className="card half">
          <label className="label">Skills</label>
          <div className="row">
            {SKILLS.map((s) => (
              <button
                key={s}
                className={`tag ${skills.includes(s) ? "active" : ""}`}
                onClick={() => setSkills((prev) => toggle(prev, s))}
                type="button"
              >
                {title(s)}
              </button>
            ))}
          </div>
        </section>

        <section className="card half">
          <label className="label">Time per week (hours)</label>
          <div className="controls">
            <input className="input" type="range" min={5} max={60} value={timePerWeek} onChange={(e) => setTimePerWeek(Number(e.target.value))} />
            <div className="kpill">{timePerWeek}h</div>
          </div>
        </section>

        <section className="card half">
          <label className="label">Starting budget (USD)</label>
          <div className="controls">
            <input className="input" type="range" min={0} max={1000} step={25} value={budget} onChange={(e) => setBudget(Number(e.target.value))} />
            <div className="kpill">${budget}</div>
          </div>
        </section>

        <section className="card">
          <label className="label">Target geography</label>
          <div className="row">
            {(["global", "local"] as const).map((g) => (
              <button
                key={g}
                className={`tag ${geo === g ? "active" : ""}`}
                onClick={() => setGeo(g)}
                type="button"
              >
                {title(g)}
              </button>
            ))}
          </div>
        </section>

        <section className="card">
          <div className="controls">
            <button className="btn" onClick={onGenerate}>Generate Ideas</button>
            <button className="tag" onClick={() => setSeed(Date.now())} type="button">Shuffle</button>
          </div>
        </section>

        {ideas && ideas.length > 0 && (
          <section className="card">
            <Results ideas={ideas} />
          </section>
        )}
      </div>

      <div className="footer">Built for ambitious teens. Ship fast. Iterate faster.</div>
    </div>
  );
}

function Results({ ideas }: { ideas: Idea[] }) {
  return (
    <div className="grid">
      {ideas.map((idea, idx) => (
        <div key={idx} className="result">
          <h3 className="ideaTitle">{idea.title}</h3>
          <div className="small">Categories: {idea.categories.join(" ? ")}</div>
          <div className="sep" />
          <p>{idea.description}</p>
          <div className="kv">
            <div className="kpill">Time to first $1k: {idea.estTimeToFirst1kMonths} mo</div>
            <div className="kpill">Difficulty: {"?".repeat(idea.initialDifficulty)}</div>
          </div>
          <div className="sep" />
          <p><b>Why now:</b> {idea.whyNow}</p>
          <p><b>Wedge:</b> {idea.wedge}</p>
          <p><b>First customer:</b> {idea.idealFirstCustomer}</p>
          <p><b>Monetization:</b> {idea.monetization}</p>
          <p><b>Moat:</b> {idea.moat}</p>
          <div className="sep" />
          <p className="small"><b>First month plan</b></p>
          <ol>
            {idea.stepsFirstMonth.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  );
}

function title(s: string) { return s[0].toUpperCase() + s.slice(1); }
