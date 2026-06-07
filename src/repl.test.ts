import { cleanInput } from "./repl.js";

import { describe, expect, test } from "vitest";

describe.each([
  {
    input: "  hello  world  ",
    expected: ["hello", "world"],
  },
  // TODO: more test cases here
]) // we'll do stuff here in a bit

describe.each([
  {
    input: "  hello  world  ",
    expected: ["hello", "world"],
  },
  {
    input: "hello  world  ",
    expected: ["hello", "world"],
  },
  {
    input: "  helloworld  ",
    expected: ["helloworld"],
  },
  {
    input: "  hello  wor  ld",
    expected: ["hello", "wor","ld"],
  },
  // TODO: more test cases here
])("cleanInput($input)", ({ input, expected }) => {
  test(`Expected: ${expected}`, () => {
    const actual:string[] = cleanInput(input)
    expect(actual).toHaveLength(expected.length);
    for (const i in expected) {
      expect(actual[i]).toBe(expected[i]);
    }
  });
});