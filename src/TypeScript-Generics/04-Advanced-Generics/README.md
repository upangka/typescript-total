# Advanced Generics

## 核心

### Generics with Conditional Types

[17-you-say-goodbye-i-say-hello.test.ts](./17-you-say-goodbye-i-say-hello.test.ts)

```TypeScript
// 第一种
function youSayGoodbyeISayHello<T extends "hello" | "goodbye">(greeting: T) {
  return (greeting === "goodbye" ? "hello" : "goodbye") as T extends "hello"
    ? "goodbye"
    : "hello"
}

// 第二种
type Greeting<T> = T extends "hello" ? "goodbye" : "hello"
function youSayGoodbyeISayHello<T extends "hello" | "goodbye">(greeting: T) {
  return (greeting === "goodbye" ? "hello" : "goodbye") as Greeting<T>
}
```

---

### 🔥Cache泛型接口+泛型函数

a generic method declared on a generic interface. 「容器装 `T`，方法现场变出 `U`、返回一个装 `U` 的新容器」的形状，(两层泛型)

[19-generic-interfaces-with-functions.test.ts](./19-generic-interfaces-with-functions.test.ts)

```typescript
export interface Cache<T> {
  get: (key: string) => T | undefined
  set: (key: string, value: T) => void
  // 📌重点
  clone: <U>(transform: (elem: T) => U) => Cache<U>
}

// 工厂函数
const createCache = <T>(initialCache?: Record<string, T>): Cache<T> => {
  const cache: Record<string, T> = initialCache || {}

  // 这里只是定义，而不是调用（clone里面有一个：createCache，不是无限递归）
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
```

注意clone方法的签名`Cache<number>.clone: <string>(transform: (elem: number) => string) => Cache<string>`

```TypeScript
/*
const numberCache: {
 get: (key: string) => number | undefined;
 set: (key: string, value: number) => void;
 clone: <U>(transform: (elem: number) => U) => Cache<U>;
}
*/
// 此时numerCache的clone的U还没有推断出来，直到下面具体调用
const numberCache = createCache<number>()


// Cache<number>.clone: <string>(transform: (elem: number) => string) => Cache<string>
// const stringCache: Cache<string>
const stringCache = numberCache.clone((elem) => {
  return String(elem)
})
```

#### 关于定义与递归

```TypeScript
const createCache = <T>(initialCache?: Record<string, T>): Cache<T> => {
  ...
  return {
    ...
    clone: (transform) => {
      ...
      return createCache(newCache)
    },
  }
}
```

```TypeScript
createCache(newCache)
        │
        │ ① 执行 createCache 函数体：
        │      const cache = newCache || {}
        ▼
  ┌───────────────────────────────────────────────────────┐
  │  return {                                               │
  │    get:    (key) => ...,        ← 只是【定义】，没跑    │
  │    set:    (key,value) => ...,  ← 只是【定义】，没跑    │
  │    clone:  (transform) => {...} ← 只是【定义】，没跑！  │
  │  }                                                       │
  └───────────────────────────────────────────────────────┘
        │
        │ ② return 完，createCache 就【结束了】
        │     —— 它从头到尾没调用 clone
        ▼
  ✅ 拿到一个新的 Cache 对象，函数返回。没有下一环。
```

#### 泛型贯通

```TypeScript
Cache<T> 上的 T：整个缓存「装什么」——numberCache 是 Cache<number>，T = number
        │
        │  clone 被调用时，现场开一个【新的】类型参数 U
        ▼
  clone: <U>(transform: (elem: T) => U) => Cache<U>
        │            └── 入参 transform：(elem: T) => U ──┘
        │                T 进、U 出，U 从 transform 的返回位被推断
        ▼
  返回 Cache<U>：一个装 U 的【全新】缓存，跟原来的 Cache<T> 脱钩
```

### ✅️必不可少的泛型

[20-spotting-useless-generics.test.ts](./20-spotting-useless-generics.test.ts)

```TypeScript
// 放宽key的类型
const getValue = <TObj>(obj: TObj, key: keyof TObj) => {
  return obj[key]
}

// 优化： extends 收窄
const getValue = <T, TKey extends keyof T>(obj: T, key: TKey) => {
  return obj[key]
}
```

原理如下：

```TypeScript
// type TObj = {a: number;b: string;c: boolean;}
type TObj = typeof obj
// type Ex = string | number | boolean
type Ex = TObj[keyof TObj]
// type Ex2 = [string, boolean, number]
type Ex2 = [TObj["b"], TObj["c"], TObj["a"]]
```

## 目录

- [x] Generics with Conditional Types
- [x] Fixing Errors in Generic Functions
- [x] Generic Function Currying
- [x] Generic Interfaces with Functions
- [x] Spotting Useless Generics
- [x] Spotting Missing Generics
- [x] How tRPC Handles Inheritable Generics
- [x] Refactoring Generics for a Cleaner API
- [x] The Partial Inference Problem
