import type { OutcomeId, ProjectId } from "./projects";
import { PROJECTS } from "./projects";
import { QUESTIONS, getOption, type Answers } from "./questions";
import { resolveProfile, type Profile } from "./profiles";

const ALL_OUTCOMES: OutcomeId[] = [
  "aurora-bay",
  "carob-hill",
  "greenville",
  "exquisite",
  "agent-partner",
];

/**
 * Eşitlik kırıcı öncelik: yüksek bütçe + premium hedef Exquisite'i,
 * kira/sahil Aurora'yı öne çeker. Bu sıralama yalnızca puanlar eşitse devreye girer.
 */
function tieBreakPriority(answers: Answers): OutcomeId[] {
  const budget = answers["q5"];
  const goal = answers["q2"];

  // Varsayılan öncelik
  let order: OutcomeId[] = [
    "aurora-bay",
    "exquisite",
    "carob-hill",
    "greenville",
    "agent-partner",
  ];

  if (budget === "500plus" || budget === "300-500" || goal === "quality") {
    order = ["exquisite", "aurora-bay", "greenville", "carob-hill", "agent-partner"];
  } else if (goal === "rental" || goal === "holiday") {
    order = ["aurora-bay", "exquisite", "carob-hill", "greenville", "agent-partner"];
  } else if (goal === "appreciation") {
    order = ["carob-hill", "aurora-bay", "greenville", "exquisite", "agent-partner"];
  } else if (budget === "u100" || budget === "100-180") {
    order = ["carob-hill", "greenville", "aurora-bay", "exquisite", "agent-partner"];
  }
  return order;
}

export interface ScoreResult {
  scores: Record<OutcomeId, number>;
  outcome: OutcomeId;
  /** agent-partner dışı sonuçlarda dolu olur. */
  project: (typeof PROJECTS)[keyof typeof PROJECTS] | null;
  profile: Profile;
  isAgent: boolean;
}

/**
 * Tüm cevapları toplayıp en uygun sonucu hesaplar.
 * - Her seçenek projelere puan ekler.
 * - "İş ortaklığı" seçimi agent-partner'a +5 vererek baskın hale gelir.
 * - Eşitlik durumunda bütçe ve yatırım hedefi belirleyicidir.
 */
export function computeResult(answers: Answers): ScoreResult {
  const scores = ALL_OUTCOMES.reduce((acc, id) => {
    acc[id] = 0;
    return acc;
  }, {} as Record<OutcomeId, number>);

  for (const q of QUESTIONS) {
    const optId = answers[q.id];
    if (!optId) continue;
    const opt = getOption(q.id, optId);
    if (!opt) continue;
    for (const [outcome, pts] of Object.entries(opt.scores)) {
      scores[outcome as OutcomeId] += pts ?? 0;
    }
  }

  const max = Math.max(...ALL_OUTCOMES.map((o) => scores[o]));
  const leaders = ALL_OUTCOMES.filter((o) => scores[o] === max);

  let outcome: OutcomeId;
  if (leaders.length === 1) {
    outcome = leaders[0];
  } else {
    const order = tieBreakPriority(answers);
    outcome = order.find((o) => leaders.includes(o)) ?? leaders[0];
  }

  const isAgent = outcome === "agent-partner";
  const profile = resolveProfile(outcome, answers["q2"]);

  return {
    scores,
    outcome,
    project: isAgent ? null : PROJECTS[outcome as ProjectId],
    profile,
    isAgent,
  };
}
