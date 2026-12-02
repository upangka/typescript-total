import { Equal, Expect } from "@total-typescript/helpers"

type Names = [
  "Matt Pocock",
  "Jimi Hendrix",
  "Eric Clapton",
  "John Mayer",
  "BB King",
]

// type GetSurname<T> = T extends `${string} ${infer TData}` ? TData : never
type GetSurname<T> = T extends `${infer TFirst} ${infer TSecond}`
  ? TSecond
  : never

type TName = Names[0]
type Ex = GetSurname<TName>

type tests = [
  Expect<Equal<GetSurname<Names[0]>, "Pocock">>,
  Expect<Equal<GetSurname<Names[1]>, "Hendrix">>,
  Expect<Equal<GetSurname<Names[2]>, "Clapton">>,
  Expect<Equal<GetSurname<Names[3]>, "Mayer">>,
  Expect<Equal<GetSurname<Names[4]>, "King">>,
]
