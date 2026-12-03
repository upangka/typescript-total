import { expect, it } from "vitest"
import { Equal, Expect } from "@total-typescript/helpers"

export interface Cache<T> {
  get: (key: string) => T | undefined
  set: (key: string, value: T) => void
  // 📌重点
  clone: <U>(transform: (elem: T) => U) => Cache<U>
}

// 工厂函数
const createCache = <T>(initialCache?: Record<string, T>): Cache<T> => {
  const cache: Record<string, T> = initialCache || {}

  // 这里只是定义，而不是调用（clone里面有一个：createCache）
  return {
    get: (key) => cache[key],
    set: (key, value) => {
      cache[key] = value
    },
    clone: (transform) => {
      const newCache: Record<string, any> = {} //  ← 这里用了 any！

      for (const key in cache) {
        newCache[key] = transform(cache[key])
      }
      return createCache(newCache)
    },
  }
}

it("Should let you get and set to/from the cache", () => {
  const cache = createCache<number>()

  cache.set("a", 1)
  cache.set("b", 2)

  expect(cache.get("a")).toEqual(1)
  expect(cache.get("b")).toEqual(2)
})

it("Should let you clone the cache using a transform function", () => {
  const numberCache = createCache<number>()

  numberCache.set("a", 1)
  numberCache.set("b", 2)

  // Cache<number>.clone: <string>(transform: (elem: number) => string) => Cache<string>
  // const stringCache: Cache<string>
  const stringCache = numberCache.clone((elem) => {
    return String(elem)
  })

  const a = stringCache.get("a")

  expect(a).toEqual("1")

  type tests = [Expect<Equal<typeof a, string | undefined>>]
})
