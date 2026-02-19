import { cleanInput } from "./repl";

describe("cleanInput", () => {
  test.each([
    {
      input: "  hello  world  ",
      expected: ["hello", "world"],
    },
    {
      input: "   ",
      expected: [],
    },
    {
      input: "MAP   HeLp",
      expected: ["map", "help"],
    },
  ])("normalizes '$input'", ({ input, expected }) => {
    const actual = cleanInput(input);

    expect(actual).toHaveLength(expected.length);
    for (const i in expected) {
      expect(actual[i]).toBe(expected[i]);
    }
  });
});
