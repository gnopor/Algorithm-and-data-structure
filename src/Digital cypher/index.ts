export function encode(str: String, key: number): number[] {
  const charToDigit: Record<string, number> = {
    a: 1,
    b: 2,
    c: 3,
    d: 4,
    e: 5,
    f: 6,
    g: 7,
    h: 8,
    i: 9,
    j: 10,
    k: 11,
    l: 12,
    m: 13,
    n: 14,
    o: 15,
    p: 16,
    q: 17,
    r: 18,
    s: 19,
    t: 20,
    u: 21,
    v: 22,
    w: 23,
    x: 24,
    y: 25,
    z: 26,
  };

  const keyChars = String(key).split("");
  const inputChars = str.split("");
  const result: number[] = [];

  for (let i = 0; i < inputChars.length; i++) {
    result.push(+charToDigit[inputChars[i]] + +keyChars[i % keyChars.length]);
  }

  return result;
}

const params = [
  { str: "scout", key: 1939 },
  { str: "masterpiece", key: 1939 },
];

for (let p of params) {
  console.log(
    `- input: ${JSON.stringify(p)} \n- output: ${encode(p.str, p.key)}\n`,
  );
}
