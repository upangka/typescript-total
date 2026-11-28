import { Expect, Equal } from "@total-typescript/helpers"

// 空元组类型（empty tuple type）
type A = []

// 默认类型为[]
class BuilderTuple<TList extends unknown[] = []> {
  list: TList
  constructor() {
    this.list = [] as any
  }

  push<TNum extends number>(num: TNum) {
    this.list.push(num)
    return this as unknown as BuilderTuple<[...TList, TNum]>
  }
}

//  类型：BuilderTuple<[]>
const builderBeforePush = new BuilderTuple()
const listBeforePush = builderBeforePush.list
// 类型: BuilderTuple<[1, 2, 3]>
const builderAfterPush = builderBeforePush.push(1).push(2).push(3)
const listAfterPush = builderAfterPush.list

type tests = [
  Expect<Equal<typeof builderBeforePush, BuilderTuple<[]>>>,
  Expect<Equal<typeof listBeforePush, []>>,
  Expect<Equal<typeof builderAfterPush, BuilderTuple<[1, 2, 3]>>>,
  Expect<Equal<typeof listAfterPush, [1, 2, 3]>>,
]

export {}
