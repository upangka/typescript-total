// 一句话需求：一个「除了光秃秃的 {}，啥都不收」的类型
const acceptOnlyEmptyObject = (input: Record<PropertyKey, never>) => {}

acceptOnlyEmptyObject({})

acceptOnlyEmptyObject({
  // @ts-expect-error Not Allow
  a: 1,
})
acceptOnlyEmptyObject(
  // @ts-expect-error Not Allow
  "hello",
)
acceptOnlyEmptyObject(
  // @ts-expect-error Not Allow
  42,
)
acceptOnlyEmptyObject(
  // @ts-expect-error Not Allow
  true,
)
acceptOnlyEmptyObject(
  // @ts-expect-error Not Allow
  Symbol("foo"),
)
acceptOnlyEmptyObject(
  // @ts-expect-error Not Allow
  [],
)
acceptOnlyEmptyObject(
  // @ts-expect-error Not Allow
  () => {},
)
acceptOnlyEmptyObject(
  // @ts-expect-error Not Allow
  /foo/,
)
acceptOnlyEmptyObject(
  // @ts-expect-error Not Allow
  new Error("foo"),
)
acceptOnlyEmptyObject(
  // @ts-expect-error Not Allow
  null,
)
acceptOnlyEmptyObject(
  // @ts-expect-error Not Allow
  undefined,
)
