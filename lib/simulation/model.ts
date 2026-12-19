export type Parameters = { b: number; n: number; minutes: number };
export const baseline: Parameters = { b: 2, n: 4, minutes: 30 };
export const presets = {
  A: { name: "Tanpa Intervensi", target: null },
  B: { name: "Intervensi G2", target: 5 },
  C: { name: "Intervensi G1", target: 2 },
};
export type Official = keyof typeof presets;
export const scenarios = Object.keys(presets) as Official[];
export const factors = [1, 2, 3, 4];
export const start = 8 * 60;
export const person = (id: number) => "P" + String(id).padStart(2, "0");
const two = (x: number) => String(x).padStart(2, "0");
export const clock = (minutes: number) =>
  two(Math.floor(minutes / 60)) + "." + two(minutes % 60);
export const decimal = (x: number, digits = 2) =>
  x.toFixed(digits).replace(".", ",");

export function total(b: number, n: number) {
  return b === 1 ? n + 1 : (b ** (n + 1) - 1) / (b - 1);
}

export function recurrence({ b, n }: Parameters, stop: number | null) {
  const counts = [1];
  for (let k = 0; k < n; k++) {
    counts.push(b * (counts[k] - Number(k === stop)));
  }
  return counts;
}

export type Vertex = {
  id: number;
  generation: number;
  parent: number | null;
  children: number[];
  reached: boolean;
  stopped: boolean;
};

export function eligible(params: Parameters, id: number | null): id is number {
  return (
    id !== null &&
    Number.isInteger(id) &&
    id > 1 &&
    id <= total(params.b, params.n - 1)
  );
}

export function simulate(params: Parameters, target: number | null = null) {
  const { b, n, minutes } = params;
  if (!eligible(params, target)) target = null;
  const nodes: Vertex[] = [];
  const levels: Vertex[][] = Array.from({ length: n + 1 }, () => []);
  function add(parent: Vertex | null) {
    const id = nodes.length + 1;
    const vertex: Vertex = {
      id,
      generation: parent ? parent.generation + 1 : 0,
      parent: parent?.id ?? null,
      children: [],
      reached: !parent || (parent.reached && !parent.stopped),
      stopped: target === id,
    };
    parent?.children.push(id);
    nodes.push(vertex);
    levels[vertex.generation].push(vertex);
  }
  add(null);
  // Appending to this queue preserves breadth-first IDs, even on pruned branches.
  for (const parent of nodes) {
    if (parent.generation < n) for (let i = 0; i < b; i++) add(parent);
  }
  let cumulative = 0;
  const rows = levels.map((level, g) => {
    const count = level.filter((v) => v.reached).length;
    cumulative += count;
    return {
      g,
      time: clock(start + minutes * g),
      count,
      cumulative,
      rate: g ? count / minutes : null,
    };
  });
  const prevented = nodes.length - cumulative;
  return {
    params,
    target,
    nodes,
    levels,
    rows,
    reach: cumulative,
    prevented,
    reduction: (prevented / nodes.length) * 100,
  };
}
export type Model = ReturnType<typeof simulate>;
