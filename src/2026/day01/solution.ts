function solve(input: string, compare: (a: number,b: number) => boolean): any{
  const freq = input.split("\n").reduce(
    (acc, next) => {
      acc[next] ??= 0;
      acc[next]++;
      return acc;
    },
    {} as { [key: string]: number },
  );
  const top3 = Object.entries(freq).reduce(
    (acc, [value, count]) => {
      for (let i = 0; i < acc.length; i++) {
        if (acc[i] === null) {
          acc[i] = { value, count };
          return acc;
        }
        if (compare(acc[i]!.count , count)) {
          acc = [
            ...acc.slice(0, i)!,
            { value, count },
            ...acc.slice(i)!,
          ];
          acc.pop();
          return acc;
        }
      }
      return acc;
    },
    [null, null, null] as (null | { value: string; count: number })[],
  );
  return top3.map((e) => Number(e!.value)).reduce((acc, next) => (acc * next), 1)

}

export function part1(input: string): any {
  return solve(input, (a, b) => a < b)
}

export function part2(input: string): any {
  return solve(input, (a, b) => a > b)
}
