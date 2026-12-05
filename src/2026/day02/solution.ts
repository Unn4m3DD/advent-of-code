const seq = "roygbv".split("");

function progToDist(steps: number[]) {
  let dist = 0;
  for (let i = 0; i < steps.length; i++) {
    const l = steps[i - 1] ?? 0;
    const r = steps[i];
    if (l < r) {
      dist += r - l;
    } else if (l > r) {
      dist += seq.length - l + r;
    } else {
      dist += seq.length;
    }
  }
  return dist;
}
export function part1(input: string): any {
  const steps = input.split("").map((e) => seq.indexOf(e));
  return progToDist(steps);
}

export function part2(input: string): any {
  const steps = input
    .split("")
    .map((e) => seq.indexOf(e))
    .sort((a, b) => (b || seq.length + 1) - (a || seq.length + 1));
  return progToDist(steps);
}
