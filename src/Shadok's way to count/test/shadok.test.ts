import { shadok } from "../index";

describe("Shadok's way to count", () => {
  it("Should take a number as input and output the shadok string.", () => {
    const tests = [
      {
        params: { n: 7 },
        output: "BUMEU",
      },
      {
        params: { n: 33 },
        output: "ZOGABU",
      },
      {
        params: { n: 356 },
        output: "BUBUZOBUGA",
      },
    ];

    for (let { params, output } of tests) {
      expect(shadok(params.n)).toBe(output);
    }
  });
});
