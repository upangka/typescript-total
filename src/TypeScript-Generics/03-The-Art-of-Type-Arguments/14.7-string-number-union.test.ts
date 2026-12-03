import { Equal, Expect } from "@total-typescript/helpers"

export const inferItemLiteral = <T extends number | string>(t: T) => {
  return {
    output: t,
  }
}

const result1 = inferItemLiteral("a")
const result2 = inferItemLiteral(123)

type tests = [
  Expect<Equal<typeof result1, { output: "a" }>>,
  Expect<Equal<typeof result2, { output: 123 }>>,
]

// @ts-expect-error 只允许number | string
const error1 = inferItemLiteral({
  a: 1,
})

// @ts-expect-error 只允许number | string
const error2 = inferItemLiteral([1, 2])
