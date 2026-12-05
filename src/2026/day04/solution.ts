function solve(input: string): any {
  const codes = input.split("\n");
  let result = codes
    .map((code) => {
      let subs = [] as string[];
      outer: for (let i = 1; i < code.length + 1; i++) {
        const code2 = code.split("");
        subs = code.substring(0, i).split("");
        for (let j = i; j < code2.length; j += i) {
          for (let a = 0; a < subs.length && j + a < code2.length; a++) {
            if (
              subs[a] !== "?" &&
              code2[j + a] !== "?" &&
              code2[j + a] !== subs[a]
            ) {
              continue outer;
            }
            if (subs[a] === "?" && code2[j + a] !== "?") subs[a] = code2[j + a];
            if (code2[j + a] === "?" && subs[a] !== "?") code2[j + a] = subs[a];
          }
        }
        break;
      }
      return subs.length;
    })
    .reduce((acc, next) => acc + next, 0);
  return result;

}


export function part1(input: string): any {
  return solve(input)
}

export function part2(input: string): any {
  return solve(input.replaceAll("\n", ""));
}
