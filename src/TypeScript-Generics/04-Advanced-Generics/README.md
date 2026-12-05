# Advanced Generics

**泛型接口+泛型函数**

**类型参数预填充**

## 核心

| 内容                                     | 代码                                                                                                 | 等级       |
| :--------------------------------------- | :--------------------------------------------------------------------------------------------------- | ---------- |
| ✅️Generics with Conditional Types        | [17-you-say-goodbye-i-say-hello.test.ts](./17-you-say-goodbye-i-say-hello.test.ts)                   | 5          |
| ✅️Fixing Errors in Generic Functions     | [17.5-inference-inside-generic-functions.test.ts](./17.5-inference-inside-generic-functions.test.ts) | 5          |
| ✅️Generic Function Currying              | [18-generic-currying.test.ts](./18-generic-currying.test.ts)                                         | 5          |
| ✅️Generic Interfaces with Functions      | [19-generic-interfaces-with-functions.test.ts](./19-generic-interfaces-with-functions.test.ts)       | 10夯爆💥了 |
| ✅️Spotting Useless Generics              | [20-spotting-useless-generics.test.ts](./20-spotting-useless-generics.test.ts)                       | 5          |
| ✅️Spotting Missing Generics              | [20.5-spotting-missing-generics.test.ts](./20.5-spotting-missing-generics.test.ts)                   | 5          |
| ✅️How tRPC Handles Inheritable Generics  |                                                                                                      |            |
| ✅️Refactoring Generics for a Cleaner API | [20.6-reusable-context.test.ts](./20.6-reusable-context.test.ts)                                     | 10夯爆💥了 |
| ✅️The Partial Inference Problem          | [20.7-working-around-partial-inference.test.ts](./20.7-working-around-partial-inference.test.ts)     | 5          |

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

Spotting Missing Generics(发现必不可少的泛型)

[20.5-spotting-missing-generics.test.ts](./20.5-spotting-missing-generics.test.ts)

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
export type TObj = typeof obj              // {a:number; b:string; c:boolean}
export type Ex  = TObj[keyof TObj]         // number | string | boolean  ← 就是旧版返回值
export type Ex2 = [TObj["b"], TObj["c"], TObj["a"]]  // [string, boolean, number]
```

| 对比维度         | 旧版`key: keyof TObj`         | 新版`TKey extends keyof T`           |
| ---------------- | ----------------------------- | ------------------------------------ |
| key 的身份       | 一个「联合类型」的入参        | 一个「独立类型参数」                 |
| 记不记得哪个 key | ❌ 忘了，只剩联合             | ✅ 记住了字面量`"a"` / `"b"` / `"c"` |
| 索引访问结果     | `TObj[keyof T]` = **大联合**  | `T[TKey]` = **精确那一个**           |
| 返回精度         | `number \| string \| boolean` | `number` / `string` / `boolean`      |

### 🎯去掉不必要的泛型

从「按字段各开一个坑」变成「整个对象一把抓、再按索引拆」

核心动作：把「两个类型参数 `T1`/`T2`」合并成「一个类型参数 `TParams`」，字段类型不再靠独立泛型记，而是靠 `TParams["a"]` / `TParams["b"]` 索引访问现取。 **单一事实来源（Single Source Of Truth ）SSOT**

当你发现同一个东西的类型/状态在好几个地方各存了一份、还得手动保持同步，那就是 SSOT 被破坏了，该考虑「收拢成一处 + 其余派生」

[20-spotting-useless-generics.test.ts](./20-spotting-useless-generics.test.ts)

```typescript
// 待优化
const returnBothOfWhatIPassIn = <T1, T2>(params: {
  a: T1
  b: T2
}): [T1, T2] => {
  return [params.a, params.b]
}

// 去掉多余的泛型
const returnBothOfWhatIPassIn = <
  TParams extends {
    a: unknown
    b: unknown
  },
>(
  params: TParams,
): [TParams["a"], TParams["b"]] => {
  return [params.a, params.b]
}
```

---

### 🔥Partial Type Argument Inference（部分类型参数推断）

「 **注入源类型参数** 」这个词，其实是一个正经模式——它常叫：

- **Partial Type Argument Inference（部分类型参数推断）** 的手动挡版本：TS 没法「只指定一部分泛型、剩下让编译器推」，你就用「外层函数钉死某几个泛型、内层函数推断其余」来手动实现。
- 或者叫 **type injection / 类型参数预填充** ：外层把类型「注进去」，内层拿着这个已知类型去推。

TS 不支持「只指定一部分泛型、剩下的让编译器推」——要不全推、要不全给。**注入式设计**是绕开这个限制的 **手动实现** ：外层把「该固定死的类型」提前填好（预填充），内层在这个已知前提下只负责推剩下的。**你把「类型信息的流向」主动拆成了两段：先注入、后推断。**

[20.6-reusable-context.test.ts](./20.6-reusable-context.test.ts)

```typescript
// 这里不是从值从推断出TTheme,而是注入源类型参数，用于在下游推断出各种内容
// 工厂函数
const makeUseStyled = <TTheme = {}>() => {
  return (func: (theme: TTheme) => CSSProperties) => {
    // Imagine that this function hooks into a global theme
    // and returns the CSSProperties
    return {} as CSSProperties
  }
}

// 注入源类型参数的位置(类型预填充)：在顶层传递类型参数，并在下游各处进行推断
const useStyled = makeUseStyled<MyTheme>() // // ← 显式注入

// 使用的时候useStyled此时已经有了MyTheme的类型
const buttonStyle = useStyled((theme) => ({
  color: theme.color.primary,
  fontSize: theme.fontSize.small,
}))

const divStyle = useStyled((theme) => ({
  color: theme.color.primary,
  fontSize: theme.fontSize.small,
}))
```

`useStyled`的使用场景

```
你（调用方）                    useStyled 内部                    func
       │                                │                             │
       │  useStyled(fn)  ────────────▶  │                             │
       │  只传 func，不传 theme          │                             │
       │                                │                             │
       │                         【theme 从这来】                      │
       │                    从全局主题/hook 拿到 theme                  │
       │                                │                             │
       │                                │  fn(theme)  ─────────────▶ │
       │                                │  用全局 theme 调 func        │ 收到 theme，
       │                                │                             │ 返回样式
       ◀────────────────────────  CSSProperties                       │
```

大概长这样:

```TypeScript
const useStyled = <TTheme = {}>(func: (theme: TTheme) => CSSProperties) => {
  const theme = useTheme<TTheme>()   // ← theme 从全局 hook 来，不是从参数来
  return func(theme)                 // ← useStyled 内部「替你」把 theme 喂给 func
}
```

#### 🔥实战

[20.7-working-around-partial-inference.test.ts](./20.7-working-around-partial-inference.test.ts)

不够精确:

```TypeScript
const makeSelectors = <TSource>(
  selectors: Record<string, (source: TSource) => any>,
) => {
  return selectors
}

// const selectors: Record<string, (source: Source) => any>
const selectors = makeSelectors<Source>({
  getFullName: (source) =>
    `${source.firstName} ${source.middleName} ${source.lastName}`,
  getFirstAndLastName: (source) => `${source.firstName} ${source.lastName}`,
  getFirstNameLength: (source) => source.firstName.length,
})
```

精确推导:

```TypeScript
注入 Source ──焊死──▶ 返回 innerFn ──传对象──▶ TSelectors 推断
                                              （source 已是 Source）
                                                    │
                                                    ▼
                                        返回精确对象类型，测试全过
```

```TypeScript
//  精确推导
const makeSelectors =
  <Source>() =>
  <TSelectors extends Record<string, (source: Source) => any>>(
    selectors: TSelectors,
  ) =>
    selectors

/*
const selectors: {
 getFullName: (source: Source) => string;
 getFirstAndLastName: (source: Source) => string;
 getFirstNameLength: (source: Source) => number;
}
*/
const selectors = makeSelectors<Source>()({
  getFullName: (source) =>
    `${source.firstName} ${source.middleName} ${source.lastName}`,
  getFirstAndLastName: (source) => `${source.firstName} ${source.lastName}`,
  getFirstNameLength: (source) => source.firstName.length,
})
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
