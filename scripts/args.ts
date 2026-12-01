export function puzzleArgs(args: string[]) {
  const day = args[0];
  if (!day || !/^\d+$/.test(day) || Number(day) < 1 || Number(day) > 25) {
    throw new Error('Provide a day from 1 to 25, e.g. npm run day -- 1 --example');
  }
  const options = args.slice(1);
  let year = '2026';
  let example = false;
  let part: '1' | '2' | undefined;
  for (let i = 0; i < options.length; i++) {
    const flag = options[i];
    if (flag === '--example') example = true;
    else if (flag === '--year') {
      const value = options[++i];
      if (!value || !/^20\d{2}$/.test(value) || Number(value) < 2015) throw new Error('Invalid --year');
      year = value;
    } else if (flag === '--part') {
      const value = options[++i];
      if (value !== '1' && value !== '2') throw new Error('--part must be 1 or 2');
      part = value;
    } else throw new Error(`Unknown option: ${flag}`);
  }
  return { day: day.padStart(2, '0'), year, example, part };
}
