import { Equal, Expect } from "@total-typescript/helpers"

type Person = {
  name: string
  age: number
  birthdate: Date
}

export function remapPerson<Key extends keyof Person>(
  key: Key,
  value: Person[Key],
): Person[Key] {
  if (key === "birthdate") {
    // as： 一个是骗编译器、一个是帮编译器（这里属于这的补位）
    return new Date() as Person[Key]
  }

  return value
}

const date = remapPerson("birthdate", new Date())
const num = remapPerson("age", 42)
const name = remapPerson("name", "John Doe")

type tests = [
  Expect<Equal<typeof date, Date>>,
  Expect<Equal<typeof num, number>>,
  Expect<Equal<typeof name, string>>,
]
