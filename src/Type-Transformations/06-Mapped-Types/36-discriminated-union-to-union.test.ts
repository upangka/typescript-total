import { Equal, Expect } from "@total-typescript/helpers"

type Fruits =
  | {
      name: "apple"
      color: "red"
    }
  | {
      name: "banana"
      color: "yellow"
    }
  | {
      name: "orange"
      color: "orange"
    }

// 公共key:  "apple" | "banana" | "orange"
// type Keys = Fruits["name"]

// type TransformedFruits = {
//   [F in Fruits as F["name"]]: `${F["name"]}:${F["color"]}`
// }[Keys]

type TransformedFruits = {
  [F in Fruits as F["name"]]: `${F["name"]}:${F["color"]}`
}[Fruits["name"]]

type tests = [
  Expect<
    Equal<TransformedFruits, "apple:red" | "banana:yellow" | "orange:orange">
  >,
]
