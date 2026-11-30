import { Equal, Expect } from "@total-typescript/helpers"

export function makeEventHandlers<TObj>(
  obj: TObj & {
    [K in keyof TObj]: (arg: K) => unknown
  },
) {
  return obj
}

const obj = makeEventHandlers({
  click: (name) => {
    console.log(name)

    type test = Expect<Equal<typeof name, "click">>
    return {}
  },
  focus: (name) => {
    console.log(name)

    type test = Expect<Equal<typeof name, "focus">>
    return true
  },
  change: (name) => {
    console.log(name)
    type test = Expect<Equal<typeof name, "change">>
    return "Nice"
  },
})
