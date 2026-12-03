// When returning the value only, it infers
// the literal type
const acceptsValueOnly = <T>(t: T) => {
  return t
}

const result = acceptsValueOnly("a")
//    类型=> const result: "a"

const acceptsValueInAnObject = <T>(obj: { input: T }) => {
  return obj.input
}

const result2 = acceptsValueInAnObject({ input: "abc" })
//    类型=> const result2: string

const result2WithAsConst = acceptsValueInAnObject({ input: "abc" } as const)
//    类型=> const result2WithAsConst: "abc"

const acceptsValueInAnObjectFieldWithConstraint = <T extends string>(obj: {
  input: T
}) => {
  return obj.input
}

const result3 = acceptsValueInAnObjectFieldWithConstraint({ input: "abc" })
//    类型=> const result3: "abc"

const acceptsValueWithObjectConstraint = <
  T extends {
    input: string
  },
>(
  obj: T,
) => {
  return obj.input
}

const result4 = acceptsValueWithObjectConstraint({ input: "abc" })
//    类型=> const result4: string

const result4WithAsConst = acceptsValueWithObjectConstraint({
  input: "abc",
} as const)
//    类型=> const result4WithAsConst: string

export {}
