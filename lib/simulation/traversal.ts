import { recurrence, type Model } from "./model";

export type Algorithm = "BFS" | "DFS";

export function traverse({ nodes }: Model, algorithm: Algorithm) {
  const pending = [1];
  const order: number[] = [];
  // Snapshots use the front of the queue or the top of the stack first.
  const frames = [[1]];
  while (pending.length) {
    const id = algorithm === "BFS" ? pending.shift()! : pending.pop()!;
    order.push(id);
    const node = nodes[id - 1];
    if (!node.stopped) {
      pending.push(
        ...(algorithm === "BFS" ? node.children : [...node.children].reverse()),
      );
    }
    frames.push(algorithm === "BFS" ? [...pending] : [...pending].reverse());
  }
  return { order, frames };
}

export function validate(model: Model) {
  const { b, n } = model.params;
  // Locate the stop from the index alone, independently of graph edges.
  let stop = null;
  if (model.target) {
    let end = 1;
    for (let g = 1; g < n; g++) {
      end += b ** g;
      if (model.target <= end) {
        stop = g;
        break;
      }
    }
  }
  const values = [
    recurrence(model.params, stop).reduce((sum, count) => sum + count, 0),
    model.nodes.filter((node) => node.reached).length,
    traverse(model, "BFS").order.length,
    traverse(model, "DFS").order.length,
  ];
  return { values, valid: values.every((x) => x === values[0]) };
}
