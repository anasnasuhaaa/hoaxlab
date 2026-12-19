import test from "node:test";
import assert from "node:assert/strict";
import {
  baseline,
  decimal,
  factors,
  presets,
  simulate,
  total,
} from "../lib/simulation/model";
import { traverse, validate } from "../lib/simulation/traversal";
import { initial, restore, stageSession } from "../lib/simulation/session";

const full = simulate(baseline);
const ascending = full.nodes.map((v) => v.id);
const preorder = [
  1, 2, 4, 8, 16, 17, 9, 18, 19, 5, 10, 20, 21, 11, 22, 23, 3, 6, 12, 24, 25,
  13, 26, 27, 7, 14, 28, 29, 15, 30, 31,
];
test("binary tree geometry, times and rates", () => {
  assert.equal(full.nodes.length, 31);
  assert.equal(full.nodes.flatMap((v) => v.children).length, 30);
  assert.equal(full.levels.length, 5);
  assert.equal(full.nodes.filter((v) => v.children.length).length, 15);
  assert.equal(full.nodes.filter((v) => !v.children.length).length, 16);
  for (const v of full.nodes) {
    assert.deepEqual(v.children, v.id <= 15 ? [v.id * 2, v.id * 2 + 1] : []);
    assert.equal(v.parent, Math.floor(v.id / 2) || null);
  }
  assert.deepEqual(
    full.rows.map((v) => v.count),
    [1, 2, 4, 8, 16],
  );
  assert.deepEqual(
    full.rows.map((v) => v.cumulative),
    [1, 3, 7, 15, 31],
  );
  assert.deepEqual(
    full.rows.map((v) => v.rate),
    [null, 2 / 30, 4 / 30, 8 / 30, 16 / 30],
  );
  assert.deepEqual(
    full.rows.map((v) => v.time),
    ["08.00", "08.30", "09.00", "09.30", "10.00"],
  );
});
test("traversal order and actual pending nodes", () => {
  const bfs = traverse(full, "BFS"),
    dfs = traverse(full, "DFS");
  assert.deepEqual(
    bfs.order,
    Array.from({ length: 31 }, (_, i) => i + 1),
  );
  assert.deepEqual(dfs.order, preorder);
  assert.deepEqual(bfs.frames[2], [3, 4, 5]);
  assert.deepEqual(dfs.frames[2], [4, 5, 3]);
  assert.deepEqual(dfs.frames[31], []);
});
for (const { target, counts, blocked, reach, reduction } of [
  {
    target: presets.B.target,
    counts: [1, 2, 4, 6, 12],
    blocked: [10, 11, 20, 21, 22, 23],
    reach: 25,
    reduction: "19,35",
  },
  {
    target: presets.C.target,
    counts: [1, 2, 2, 4, 8],
    blocked: [4, 5, 8, 9, 10, 11, 16, 17, 18, 19, 20, 21, 22, 23],
    reach: 17,
    reduction: "45,16",
  },
  {
    target: 7,
    counts: [1, 2, 4, 6, 12],
    blocked: [14, 15, 28, 29, 30, 31],
    reach: 25,
    reduction: "19,35",
  },
])
  test("stop at " + target, () => {
    const model = simulate(baseline, target);
    assert.equal(model.reach, reach);
    assert.equal(model.prevented, blocked.length);
    assert.equal(decimal(model.reduction), reduction);
    assert.deepEqual(
      model.rows.map((r) => r.count),
      counts,
    );
    assert.deepEqual(
      model.nodes.filter((v) => !v.reached).map((v) => v.id),
      blocked,
    );
    for (const algorithm of ["BFS", "DFS"] as const) {
      const { order } = traverse(model, algorithm);
      assert.ok(order.includes(target));
      assert.equal(new Set(order).size, reach);
      assert.deepEqual(
        order,
        (algorithm === "BFS" ? ascending : preorder).filter(
          (id) => !blocked.includes(id),
        ),
      );
    }
    assert.deepEqual(validate(model).values, Array(4).fill(reach));
  });
test("sensitivity and all supported branch/depth combinations", () => {
  assert.deepEqual(
    factors.map((b) => total(b, 4)),
    [5, 31, 121, 341],
  );
  for (const b of factors)
    for (const n of factors) {
      for (let minutes = 10; minutes <= 60; minutes++) {
        const model = simulate({ b, n, minutes });
        assert.equal(model.reach, total(b, n));
        assert.equal(model.rows[n].rate, b ** n / minutes);
        assert.deepEqual(validate(model).values, Array(4).fill(total(b, n)));
      }
      for (let target = 2; target <= total(b, n - 1); target++) {
        const model = simulate({ b, n, minutes: 30 }, target);
        assert.equal(
          model.reach,
          total(b, n) - total(b, n - model.nodes[target - 1].generation) + 1,
        );
        assert.equal(validate(model).valid, true);
      }
    }
});
test("disagreement is detected independently", () => {
  const altered = simulate(baseline);
  altered.nodes[2].reached = false;
  assert.deepEqual(validate(altered), {
    values: [31, 30, 31, 31],
    valid: false,
  });
});
test("versioned storage rejects malformed or incompatible state", () => {
  for (const value of [null, "{", "null", '{"version":0}', "[]"])
    assert.deepEqual(restore(value), initial);
  const saved = {
    ...initial,
    scenario: "Kustom",
    target: 5,
    step: 22,
    generation: 1,
    speed: 2,
    stage: 3,
    times: false,
  };
  const read = (s: unknown) =>
    restore(JSON.stringify({ version: 1, session: s }));
  assert.deepEqual(read(saved), saved);
  assert.deepEqual(read({ ...saved, params: { b: 1, n: 2, minutes: 30 } }), {
    ...saved,
    params: { b: 1, n: 2, minutes: 30 },
    target: null,
    step: 0,
  });
  assert.equal(
    read({ ...saved, params: { b: 500, n: -1, minutes: 1 }, step: 600 }).step,
    0,
  );
  assert.equal(read({ ...saved, scenario: "C" }).target, 2);
});
test("guided stages are independent", () => {
  assert.deepEqual(
    Array.from({ length: 6 }, (_, i) => stageSession(i).target),
    [null, 5, 2, null, null, null],
  );
  assert.equal(stageSession(3).mode, "BFS & DFS");
  assert.equal(stageSession(5).mode, "Validasi");
});
