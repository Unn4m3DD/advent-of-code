export function part1(input: string): any {
  const map = input.split("\n").map((e) => e.split(""));
  let result = 0;
  for (let i = 0; i < map.length; i++) {
    for (let j = 0; j < map[i].length; j++) {
      if (map[i][j] === "#") {
        for (let x = 1; x + i < map.length; x++) {
          if (
            map[i + x][j] === "#" &&
            map[i][j + x] === "#" &&
            map[i + x][j + x] === "#"
          )
            result++;
        }
      }
    }
  }
  return result;
}

export function part2(input: string): any {
  const map = input.split("\n").map((e) => e.split(""));
  let result = 0;
  for (let i = 0; i < map.length; i++) {
    for (let j = 0; j < map[i].length; j++) {
      if (map[i][j] === "#") {
        for (let y = 0; y + j < map.length; y++) {
          for (let x = 1; x + i < map.length; x++) {
            if (
              map[i + x]?.[j + y] === "#" &&
              map[i - y]?.[j + x] === "#" &&
              map[i + x - y]?.[j + x + y] === "#"
            )
              result++;
          }
        }
      }
    }
  }
  return result;
}
