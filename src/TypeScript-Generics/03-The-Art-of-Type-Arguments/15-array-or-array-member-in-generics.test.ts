import { Equal, Expect } from "@total-typescript/helpers"

// 直接泛型占位能够赋值给数组的元素的联合类型，和Record那里差不多
const makeStatus = <TElement extends string>(statuses: TElement[]) => {
  return statuses
}
// const statuses: ("INFO" | "DEBUG" | "ERROR" | "WARNING")[]
const statuses = makeStatus(["INFO", "DEBUG", "ERROR", "WARNING"])

type tests = [
  Expect<Equal<typeof statuses, Array<"INFO" | "DEBUG" | "ERROR" | "WARNING">>>,
]
