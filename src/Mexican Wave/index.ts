export function wave(str: string): Array<string> {
  const length = str.length;
  if (length == 0) return [];
  const splitted = str.split("");
  const result: string[] = [];

  for (let i = 0; i < length; i++) {
    if (!splitted[i].trim()) continue;
    const snapshot = [...splitted];
    snapshot[i] = splitted[i].toUpperCase();
    result.push(snapshot.join(""));
  }

  return result;
}
const params = [{ str: "hello" }, { str: "codewars" }, { str: "two words" }];

for (let p of params) {
  console.log(`- input: ${JSON.stringify(p)} \n- output: ${wave(p.str)}\n`);
}
