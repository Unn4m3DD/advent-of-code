import { expect, test } from "vitest";
import { part1, part2 } from "./solution.ts";

test("part 1 example", async () => {
  const { default: example } = await import("./example.txt");
  expect(part1(example)).toBe(16);
});

const part1Examples = [
  ["rgbrgbrgbr", 3],
  ["?rv", 2],
  ["o??v???y", 5],
  ["??bg?v??", 4],
  ["??b?????", 1],
  ["???", 1],
  ["?bca?bcd", 7],
  ["rg", 2],
] as const;

for (const [barcode, instructions] of part1Examples) {
  test(`part 1 example: ${barcode}`, () => {
    expect(part1(barcode)).toBe(instructions);
  });
}

test("part 1 input", async () => {
  const { default: input } = await import("./input.txt");
  expect(part1(input)).toBe(8057);
});

test("part 2 example with newlines", async () => {
  const { default: example } = await import("./example-part2.txt");
  expect(part2(example)).toBe(16);
});

test("part 2 example without newlines", async () => {
  const { default: example } = await import("./example-part2.txt");
  expect(part2(example.replaceAll("\n", ""))).toBe(16);
});

test("part 2 input", async () => {
  const { default: input } = await import("./input.txt");
  expect(part2(input)).toBe(1921);
});
