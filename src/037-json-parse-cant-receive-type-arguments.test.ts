import { Expect, Equal } from "@total-typescript/helpers";
import { expect, it } from "vitest";

// 给返回值加类型注解
const parsedData = JSON.parse('{"name": "Alice", "age": 18}') as {
  name: string;
  age: number;
};

type test = Expect<
  Equal<
    typeof parsedData,
    {
      name: string;
      age: number;
    }
  >
>;

it("Should be the correct shape", () => {
  expect(parsedData).toEqual({
    name: "Alice",
    age: 18,
  });
});
