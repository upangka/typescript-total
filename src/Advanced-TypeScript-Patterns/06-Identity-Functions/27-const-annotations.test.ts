import { Equal, Expect } from "@total-typescript/helpers"

export const asConst = <const T>(t: T) => t

/**
const fruit: {
 readonly name: "bananas";
 readonly price: 13;
}
*/
const fruit = asConst({
  name: "bananas",
  price: 13,
})

/**
const fruits: readonly [{
 readonly name: "apple";
 readonly price: 1;
}, {
 readonly name: "banana";
 readonly price: 2;
}]
 */
const fruits = asConst([
  {
    name: "apple",
    price: 1,
  },
  {
    name: "banana",
    price: 2,
  },
])

type tests = [
  Expect<
    Equal<
      typeof fruits,
      readonly [
        {
          readonly name: "apple"
          readonly price: 1
        },
        {
          readonly name: "banana"
          readonly price: 2
        },
      ]
    >
  >,
]
