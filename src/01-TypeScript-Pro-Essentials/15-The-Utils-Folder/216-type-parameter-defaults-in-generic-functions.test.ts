const createStringMap = <T = string>() => {
  return new Map<string, T>()
}

const stringMap = createStringMap()

stringMap.set("foo", "bar")

stringMap.set(
  "bar",
  // @ts-expect-error value只能是string
  123,
)

const numberMap = createStringMap<number>()

numberMap.set("foo", 123)
numberMap.set(
  "bar",
  // @ts-expect-error value只能是value
  true,
)

const objMap = createStringMap<{ a: number }>()

objMap.set("foo", { a: 123 })

objMap.set(
  "bar",
  // @ts-expect-error value的类型应该是 { a: number }
  { b: 123 },
)
