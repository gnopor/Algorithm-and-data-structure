// Kata's description sucks

export function shadok(n: number): string {
  const digitToSyllable: Record<number, string> = {
    0: "GA",
    1: "BU",
    2: "ZO",
    3: "MEU",
  };

  const base4Converter = (num: number, remainings: number[] = []): number[] => {
    if (num < 4) return [num, ...remainings];
    const result = Math.floor(num / 4);
    const remaining = num - result * 4;

    return base4Converter(result, [remaining, ...remainings]);
  };

  const result = base4Converter(n);
  return result.map((v) => digitToSyllable[v]).join("");
}

const params = [{ n: 7 }, { n: 33 }, { n: 356 }];

for (let p of params) {
  console.log(`- input: ${JSON.stringify(p)} \n- output: ${shadok(p.n)}\n`);
}
