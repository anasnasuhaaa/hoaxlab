import {
  baseline,
  eligible,
  presets,
  scenarios,
  simulate,
  type Official,
  type Parameters,
} from "./model";
import type { Algorithm } from "./traversal";

export const key = "hoaxlab.session";
export const modes = [
  "Penyebaran",
  "BFS & DFS",
  "Uji Sensitivitas",
  "Validasi",
] as const;
export const speeds = [0.5, 1, 1.5, 2, 4];
export type Session = {
  params: Parameters;
  scenario: Official | "Kustom";
  target: number | null;
  generation: number;
  mode: (typeof modes)[number];
  algorithm: Algorithm;
  step: number;
  speed: number;
  stage: number;
  times: boolean;
};
export const initial: Session = {
  params: baseline,
  scenario: "A",
  target: null,
  generation: baseline.n,
  mode: modes[0],
  algorithm: "BFS",
  step: 0,
  speed: 1,
  stage: 0,
  times: true,
};

function integer(value: unknown, min: number, max: number, fallback: number) {
  return typeof value === "number" &&
    Number.isInteger(value) &&
    value >= min &&
    value <= max
    ? value
    : fallback;
}

export function restore(raw: string | null): Session {
  try {
    if (!raw) return initial;
    const { version, session: s } = JSON.parse(raw);
    if (version !== 1 || !s || !s.params) return initial;
    const official = scenarios.find((k) => k === s.scenario);
    if (!official && s.scenario !== "Kustom") return initial;
    const params = official
      ? baseline
      : {
          b: integer(s.params.b, 1, 4, baseline.b),
          n: integer(s.params.n, 1, 4, baseline.n),
          minutes: integer(s.params.minutes, 10, 60, baseline.minutes),
        };
    const target = official
      ? presets[official].target
      : eligible(params, s.target)
        ? s.target
        : null;
    return {
      params,
      scenario: official ?? "Kustom",
      target,
      generation: integer(s.generation, 0, params.n, 0),
      mode: modes.includes(s.mode) ? s.mode : initial.mode,
      step: integer(s.step, 0, simulate(params, target).reach, 0),
      algorithm: s.algorithm === "DFS" ? "DFS" : "BFS",
      speed: speeds.includes(s.speed) ? s.speed : 1,
      stage: integer(s.stage, 0, 5, 0),
      times: s.times !== false,
    };
  } catch {
    return initial;
  }
}

export function stageSession(stage: number): Session {
  const scenario = scenarios[stage] ?? "A";
  return {
    ...initial,
    stage,
    scenario,
    target: presets[scenario].target,
    generation: 0,
    mode: modes[Math.max(0, stage - 2)],
  };
}
