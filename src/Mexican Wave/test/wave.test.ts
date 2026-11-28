import { wave } from "../index";

describe("Mexican Wave", () => {
  it("Should turns a string into a Mexican Wave.", () => {
    const tests = [
      {
        params: { str: "hello" },
        output: ["Hello", "hEllo", "heLlo", "helLo", "hellO"],
      },
      {
        params: { str: "codewars" },
        output: [
          "Codewars",
          "cOdewars",
          "coDewars",
          "codEwars",
          "codeWars",
          "codewArs",
          "codewaRs",
          "codewarS",
        ],
      },
      {
        params: { str: "two words" },
        output: [
          "Two words",
          "tWo words",
          "twO words",
          "two Words",
          "two wOrds",
          "two woRds",
          "two worDs",
          "two wordS",
        ],
      },
    ];

    for (let { params, output } of tests) {
      expect(wave(params.str)).toEqual(output);
    }
  });
});
