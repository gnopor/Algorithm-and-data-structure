import { encode } from "../index";

describe("Digital cypher", () => {
  it("Should encode the input text using the provided key.", () => {
    const tests = [
      {
        params: { str: "scout", key: 1939 },
        output: [20, 12, 18, 30, 21],
      },
      {
        params: { str: "masterpiece", key: 1939 },
        output: [14, 10, 22, 29, 6, 27, 19, 18, 6, 12, 8],
      },
    ];

    for (let { params, output } of tests) {
      expect(encode(params.str, params.key)).toEqual(output);
    }
  });
});
