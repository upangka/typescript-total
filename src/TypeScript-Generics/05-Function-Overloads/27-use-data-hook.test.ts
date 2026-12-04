/* eslint-disable @typescript-eslint/no-floating-promises */
import { it } from "vitest"
import { Equal, Expect } from "@total-typescript/helpers"

/**
 * 当提供了initialData的时候返回值去掉undefined
 */
type FetchDataFunc<TData> = () => Promise<TData>
function useData<T>(params: { fetchData: FetchDataFunc<T> }): {
  getData: () => T | undefined
}
function useData<T>(params: { fetchData: FetchDataFunc<T>; initialData: T }): {
  getData: () => T
}
function useData<T>(params: { fetchData: FetchDataFunc<T>; initialData?: T }): {
  getData: () => T | undefined
} {
  let data = params.initialData

  params.fetchData().then((d) => {
    data = d
  })

  return {
    // () => data 是个「活」的读取器，不是快照
    getData: () => data,
  }
}

it("Should return undefined if no initial data is passed", () => {
  const numData = useData({
    fetchData: () => Promise.resolve(1),
  })

  const data = numData.getData()

  type Test1 = Expect<Equal<typeof data, number | undefined>>
})

it("Should NOT return undefined if initial data is passed", () => {
  const numData = useData({
    fetchData: () => Promise.resolve(1),
    initialData: 2,
  })

  const data = numData.getData()

  type Test1 = Expect<Equal<typeof data, number>>
})
