import { Equal, Expect } from "@total-typescript/helpers"

const appElement = document.getElementById("app")

if (!appElement) {
  // 通过抛出异常收窄下面的类型
  throw new Error("Could not find app element")
}

// 已经收窄

// eslint-disable-next-line @typescript-eslint/no-unused-vars
type Test = Expect<Equal<typeof appElement, HTMLElement>>
