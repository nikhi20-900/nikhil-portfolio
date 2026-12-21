export function plan(
  origin: number,
  goal: number,
  rocks: number[],
  astar: boolean,
) {
  const distance = (i: number) =>
    Math.abs((i % 9) - (goal % 9)) +
    Math.abs(Math.floor(i / 9) - Math.floor(goal / 9));
  const queue = [[origin]],
    cost = new Map([[origin, 0]]),
    visited = new Set<number>();
  const priority = (p: number[]) =>
    p.length + (astar ? distance(p[p.length - 1]) : 0);
  while (queue.length) {
    queue.sort((a, b) => priority(a) - priority(b) || b.length - a.length);
    const path = queue.shift()!,
      cell = path[path.length - 1];
    if (visited.has(cell)) continue;
    visited.add(cell);
    if (cell === goal) return { route: path.slice(1), visited };
    for (const next of [cell - 9, cell + 1, cell + 9, cell - 1]) {
      if (
        next < 0 ||
        next >= 63 ||
        Math.abs((next % 9) - (cell % 9)) > 1 ||
        rocks.includes(next) ||
        path.length >= (cost.get(next) ?? Infinity)
      )
        continue;
      cost.set(next, path.length);
      queue.push([...path, next]);
    }
  }
  return { route: [], visited };
}
