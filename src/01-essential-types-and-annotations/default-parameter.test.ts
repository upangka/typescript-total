import { Expect, Equal } from "@total-typescript/helpers";
import { expect, it } from "vitest";

const concatName = (first: string, last = "Blue") => {
  return `${first} ${last}`;
};

it("should return the full name", () => {
  const result = concatName("22°の", "Blue");

  type test = Expect<Equal<typeof result, string>>;

  expect(result).toEqual("22°の Blue");
});

it("should return the first name", () => {
  const result = concatName("John");

  type test = Expect<Equal<typeof result, string>>;

  expect(result).toEqual("John Blue");
});
