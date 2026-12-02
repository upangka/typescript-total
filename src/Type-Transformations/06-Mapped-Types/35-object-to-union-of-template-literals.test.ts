import { Equal, Expect } from "@total-typescript/helpers"

interface FruitMap {
  apple: "red"
  banana: "yellow"
  orange: "orange"
}

type TransformedFruit = {
  [Fruit in keyof FruitMap]: `${Fruit}:${FruitMap[Fruit]}`
}[keyof FruitMap]

type tests = [
  Expect<
    Equal<TransformedFruit, "apple:red" | "banana:yellow" | "orange:orange">
  >,
]
