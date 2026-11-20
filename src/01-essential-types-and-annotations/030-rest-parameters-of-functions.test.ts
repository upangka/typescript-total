import { Expect, Equal } from "@total-typescript/helpers";
import { expect, it } from "vitest";

// 剩余符号
export function concatenate1(...strings: string[]) {
  return strings.join("");
}

export function concatenate2(strings: string[]) {
  return strings.join("");
}

it("should concatenate strings", () => {
  const result = concatenate1("Hello", " ", "World");
  expect(result).toEqual("Hello World");

  type test = Expect<Equal<typeof result, string>>;

  const result2 = concatenate2(["22°の", "Blue"]);
  expect(result2).toEqual("22°のBlue");
});
