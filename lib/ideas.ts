export type UserProfile = {
  interests: string[];
  skills: string[];
  timePerWeekHours: number; // 5-60
  startingBudgetUSD: number; // 0-1000
  geography: "global" | "local";
};

export type Idea = {
  title: string;
  description: string;
  whyNow: string;
  wedge: string;
  idealFirstCustomer: string;
  monetization: string;
  moat: string;
  stepsFirstMonth: string[];
  estTimeToFirst1kMonths: number;
  initialDifficulty: 1 | 2 | 3 | 4 | 5; // 1 easiest
  categories: string[];
};

const components = {
  niches: [
    "after-school learning centers",
    "niche Discord communities",
    "local sports teams",
    "Minecraft and Roblox creators",
    "indie tutors",
    "micro e-commerce brands",
    "shopify app merchants",
    "YouTube shorts creators",
    "language learners",
    "college clubs",
    "home service businesses",
    "local restaurants",
    "Figma/Canva template sellers",
    "Notion creators",
    "VTubers and streamers",
    "student hackathons",
    "parents of kids under 12",
    "esports coaches",
    "student journalists",
    "school counselors",
    "teachers selling on TPT",
  ],
  problems: [
    "audience growth without ads",
    "content repurposing at scale",
    "booking + payments + reminders",
    "repeatable lead capture",
    "community analytics and alerts",
    "cold outreach that doesn't feel spammy",
    "lightweight CRM for non-salespeople",
    "AI summarization of long-form to shorts",
    "instant landing pages with proof",
    "automated partnerships matchmaking",
    "automated homework/checklist compliance",
    "1-click upsell/downsells",
    "churn prediction and save flows",
    "inbox zero + triage",
    "UGC sourcing and rights management",
    "pricing experiments without code",
    "smart templates and playbooks",
    "local SEO and review velocity",
    "reputation monitoring and response",
  ],
  solutions: [
    "a focused AI agent with guardrails",
    "a tight vertical SaaS with SMS-first UX",
    "a Chrome extension that augments existing workflows",
    "a Notion-style mini-app with hosted backend",
    "a no-code template plus an upsell playbook",
    "a Zapier-like recipe gallery with presets",
    "a lightweight mobile web app with offline-first",
    "a micro-API that plugs into their tools",
    "a link-in-bio hub with embedded actions",
    "an analytics dashboard with opinionated insights",
  ],
  moats: [
    "private benchmarks from early users",
    "proprietary prompt chains tuned to the niche",
    "community and distribution inside the niche",
    "templates with proven conversion data",
    "automations marketplace submissions",
    "playbooks encoded from top operators",
    "data network effects across accounts",
    "local relationships and referrals",
  ],
  monetization: [
    "$9-$39/mo per seat",
    "2.9% + $0.30 per transaction",
    "tiered SaaS with usage-based add-ons",
    "one-time template packs + upsell support",
    "performance-based rev share",
    "white-label for agencies",
  ],
  steps: [
    "DM 20 target users with a before/after demo",
    "Ship a clickable prototype in Figma and validate",
    "Build the smallest automation that saves 30+ mins/week",
    "Record 2 screencasts and post in relevant communities",
    "Offer 3 concierge/onboarding slots for free",
    "Close 5 paid pilots and collect testimonials",
    "Polish onboarding and add referral incentives",
    "Publish a case study and a pricing page",
  ],
};

const interestToNiche: Record<string, string[]> = {
  "ai": ["niche Discord communities", "YouTube shorts creators", "Notion creators"],
  "education": ["after-school learning centers", "language learners", "teachers selling on TPT"],
  "finance": ["micro e-commerce brands", "shopify app merchants"],
  "creator-tools": ["YouTube shorts creators", "Figma/Canva template sellers", "VTubers and streamers"],
  "local": ["home service businesses", "local restaurants", "local sports teams"],
  "gaming": ["Minecraft and Roblox creators", "esports coaches"],
  "devtools": ["shopify app merchants", "indie tutors"],
  "wellbeing": ["parents of kids under 12", "college clubs"],
};

function pick<T>(arr: T[], n: number): T[] {
  const copy = [...arr];
  const out: T[] = [];
  while (out.length < n && copy.length) {
    const i = Math.floor(Math.random() * copy.length);
    out.push(copy.splice(i, 1)[0]);
  }
  return out;
}

export function generateIdeas(profile: UserProfile, count = 6): Idea[] {
  const niches: string[] = [];
  for (const interest of profile.interests) {
    niches.push(...(interestToNiche[interest] || []));
  }
  if (niches.length === 0) niches.push(...components.niches);

  const ideas: Idea[] = [];
  for (let i = 0; i < count; i++) {
    const niche = pick(niches, 1)[0];
    const problem = pick(components.problems, 1)[0];
    const solution = pick(components.solutions, 1)[0];
    const moat = pick(components.moats, 1)[0];
    const monetization = pick(components.monetization, 1)[0];
    const steps = pick(components.steps, 4);

    const timeAdj = profile.timePerWeekHours >= 20 ? -1 : 0;
    const budgetAdj = profile.startingBudgetUSD <= 50 ? 0 : -1;
    const difficulty = (Math.max(1, Math.min(5, 3 + timeAdj + budgetAdj)) as 1|2|3|4|5);
    const timeTo1k = Math.max(1, Math.min(8, 3 + (difficulty - 3)));

    ideas.push({
      title: `${capitalize(niche)} ${titleCase(problem)} via ${titleCase(solution)}`,
      description: `A focused product for ${niche} to solve ${problem} using ${solution}. Built opinionated for the workflows of this niche to avoid bloat and beat generic tools.`,
      whyNow: `Rapid shifts in ${random(["AI tooling", "short-form content", "local search", "SMS deliverability", "creator monetization"]).toLowerCase()} create unmet needs in ${niche}. Incumbents are too broad to serve them well.`,
      wedge: `Start with one painful workflow: ${problem}. Deliver a 10x faster path using ${solution}. Expand to adjacent jobs once retention is strong.`,
      idealFirstCustomer: `A ${random(["scrappy", "ambitious", "time-poor"]).toLowerCase()} operator in ${niche} handling ${problem}. Will pay immediately if result is consistent and simple.`,
      monetization,
      moat,
      stepsFirstMonth: steps,
      estTimeToFirst1kMonths: timeTo1k,
      initialDifficulty: difficulty,
      categories: [profile.geography, ...profile.interests],
    });
  }
  return dedupeByTitle(ideas);
}

function dedupeByTitle(ideas: Idea[]): Idea[] {
  const seen = new Set<string>();
  return ideas.filter((i) => (seen.has(i.title) ? false : (seen.add(i.title), true)));
}

function titleCase(s: string): string { return s.split(" ").map(w => w[0].toUpperCase() + w.slice(1)).join(" "); }
function capitalize(s: string): string { return s[0].toUpperCase() + s.slice(1); }
function random<T>(arr: T[]): T { return arr[Math.floor(Math.random() * arr.length)]; }
