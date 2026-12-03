import { Equal, Expect } from "@total-typescript/helpers"

const returnWhatIPassIn = <T>(t: T) => {
  return t
}

const one = returnWhatIPassIn(1)
const pkmer = returnWhatIPassIn("pkmer")
const person = returnWhatIPassIn({ name: "pkmer" })

type tests = [
  Expect<Equal<typeof one, 1>>,
  Expect<Equal<typeof pkmer, "pkmer">>,
  Expect<Equal<typeof person, { name: string }>>, // 注意这里拓宽了
]

// 泛型type helper
type ReturnWhatIPassIn<T> = T

type tests2 = [
  Expect<Equal<ReturnWhatIPassIn<1>, 1>>,
  Expect<Equal<ReturnWhatIPassIn<"pkmer">, "pkmer">>,
  Expect<Equal<ReturnWhatIPassIn<{ name: string }>, { name: string }>>, // 这里与上面不同
  Expect<Equal<ReturnWhatIPassIn<{ name: "pkmer" }>, { name: "pkmer" }>>, // 这里与上面不同
]
