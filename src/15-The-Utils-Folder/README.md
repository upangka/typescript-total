# The Utils Folder

1. TS 根本推断不出来,需要显示传递类型
2. TS能够根据传递参数内容或返回值推断出类型

## 核心

### 泛型函数-Without Inference

> 这个函数 **没有「推断」这条捷径可走** ，你只能像用类型函数那样，手动写 `createStringMap<number>()`。
>
> 不传类型参数时，`T` 没被推断、也没给默认值 → TS 兜底成 `unknown`

[215-generic-functions-without-inference](./215-generic-functions-without-inference.test.ts)

```typescript
const createStringMap = <T>() => {
  return new Map<string, T>()
}

// 或者
function createStringMap<T>() {
  return new Map<string, T>()
}
```

#### 默认类型

给泛型函数的类型参数一个兜底，调用方不传时不再退化成 unknown，而是用你指定的默认类型。

[216-type-parameter-defaults-in-generic-functions](./216-type-parameter-defaults-in-generic-functions.test.ts)

```typescript
const createStringMap = <T = string>() => {
  return new Map<string, T>()
}
```

### 泛型函数TS推断类型

把 `T` 挂到入参上，TS 立刻就能从传的数组自动反推出 `T`——再也不用写 `uniqueArray<number>(...)` 了

[217-generic-functions-with-inference](./217-generic-functions-with-inference.test.ts)

```typescript
// 入参为空，T 只在返回位 → 推不出来
const createStringMap = <T>() => new Map<string, T>()

// 本节：T 挂在入参 arr 上 → 能推！
const uniqueArray = <T>(arr: T[]) => Array.from(new Set(arr))
//                         ↑↑↑↑ 抓手就在这

// typeof result 推断出来是number[]
const result = uniqueArray([1, 1, 2, 3, 4, 4, 5])
// typeof result 推断出来是string[]
const result = uniqueArray(["a", "b", "b", "c", "c", "c"])
```

### constraint类型参数

[218-type-parameter-constraints-with-generic-functions](./218-type-parameter-constraints-with-generic-functions.test.ts)

```TypeScript
// ? 就是为「兼容无 code 输入」存在
const addCodeToError = <TError extends { message: string; code?: number }>(
  error: TError,
) => {
  return {
    ...error,
    code: error.code ?? UNKNOWN_CODE,
  }
}
```

### ✅️Combining 泛型函数+泛型类型

[219-combining-generic-types-with-generic-functions](./219-combining-generic-types-with-generic-functions.test.ts)

```TypeScript
// 泛型类型
type PromiseFunc<T> = () => Promise<T>

// 泛型函数，这里是一个高阶函数，👍接受一个函数，并返回一个新的函数👍
const safeFunction =
  <T>(func: PromiseFunc<T>) =>
  async () => {
    try {
      const result = await func()
      return result
    } catch (e) {
      if (e instanceof Error) {
        return e
      }
      throw e
    }
  }
```

> 把一个「泛型类型」当作「泛型函数」的入参/出参约束来用，而且两边用同一个类型参数 `TReturn` **贯通**——函数从实参抓到 `TReturn`，喂给 `PromiseFunc<TReturn>` 去约束入参，一路不丢。

`贯通`是关键词。看 `TReturn` 的流动：

```TypeScript
// const fnex: () => Promise<number | Error>
const fnex = safeFunction(async () => 123)

safeFunction(async () => 123)
//           ↑ 实参返回 number
//  → 泛型函数推断 TReturn = number
//  → 顺手喂给 PromiseFunc<number>
//  → 入参被约束成 () => Promise<number>
//  → 返回值推断成 () => Promise<number | Error>
```

---

```
你传入:  async () => 123           类型 () => Promise<number>
                  │
                  ▼ 被 PromiseFunc<number> 约束（箭头①）
        safeFunction 的函数体
                  │
     ┌────────────┴────────────┐
  try: return result          catch: return e
     │ (number)                  │ (Error)
     └────────────┬────────────┘
                  ▼ 两条 return 合并（箭头②）
返回新函数: () => Promise<number | Error>
```

#### 补充：JS的高阶函数

```JavaScript
// 高阶函数
const f = (start) => () => console.log(start++)
```

一个更复杂的案例 [currying.js](./currying.js) 带有`async`，吃进一个函数，返回一个新函数

```JavaScript
const f = (callback) => async () => await callback()

let r = await f(
  async () =>
    await new Promise((r) =>
      setTimeout(() => {
        r(3)
      }, 1000),
    ),
)()

console.log(r) // node currying.js 1秒之后输出 3
```

### `...args: TArgs`参数列表也能被推断

`TArgs extends unknown[]`约束类型 + rest 参数 `...args: TArgs`展开

[220-multiple-type-arguments-in-generic-functions](./220-multiple-type-arguments-in-generic-functions.test.ts)

```TypeScript
type PromiseFunc<TArgs extends unknown[], TResult> = (
  ...args: TArgs
) => Promise<TResult>

const safeFunction =
  <TArgs extends unknown[], TResult>(func: PromiseFunc<TArgs, TResult>) =>
  async (...args: TArgs) => {
    try {
      const result = await func(...args)
      return result
    } catch (e) {
      if (e instanceof Error) {
        return e
      }
      throw e
    }
  }
```

类型推断：`(name: string, id: number) => Promise<string | Error>` 传递进去的参数，TS原样推断出来了

```typescript
// typeof func 是 const func: (name: string, id: number) => Promise<string | Error>
const func = safeFunction((name: string, id: number) => {
  return Promise.resolve(`hello ${name} - ${id}`)
})
```

关键点在`...args`:

```typescript
async (...args: TArgs) => { ... }
//     ↑↑ 这个 ... 就是关键：把元组「展开」成一串独立参数
```

**元组 `[name: string, id: number]` 是「一整包」** ；`...args` 里的三点把这包 **拆开、倒成一排** ，变成 `name: string, id: number` 两个独立参数。

```TypeScript
// 参数列表                       对应的元组类型
(name: string, id: number)   ↔   [name: string, id: number]
(a: boolean)                 ↔   [a: boolean]
()                           ↔   []   （空元组 = 无参）
```

### 类型谓词(`Type Predicate`)

[221-type-predicates](./221-type-predicates.test.ts)

「这个函数返回 `true` 时，TS 就把 `参数名` 收窄成 `类型`」

**关键认知** ：这个函数的 **真实返回值是 `boolean`** （函数体最后 `return` 的一定是真/假）。但你在类型层**声明**它返回 `value is {...}`——等于告诉 TS：

> 「我这个函数不光返回真假， **当你拿到 `true` 时，请顺手把 `value` 当成 `{ data: { id: string } }` 来用** 。」

```typescript
const hasDataAndId = (
  value: unknown,
): value is { data: { id: string } } => { ... }
//  ↑     ↑      └────────┬────────┘
//  参数名  谓词关键字      收窄目标类型
```

**这就是它跟普通 `boolean` 函数的本质区别** ——普通 `boolean` 返回 `true` 啥也不会发生；类型谓词返回 `true`，调用处那个变量就被**收窄**了。

Unsafe不安全，因为没有`keep in sync`，如果写成下面这样，虽然骗过了TS的检查，但是在运行的时候会报错。（最大的坑：TS 完全信任你，不校验函数体）

```typescript
// Unsafe不安全，因为没有keep in sync
const hasDataAndId = (
  value: unknown,
): value is {
  data: {
    id: string
  }
} => true
```

### 断言函数（`Assertion Function`）

谓词是「返回 true 才收窄」，断言是「不满足就抛错、能走到后面就说明已收窄」

[222-assertion-functions](./222-assertion-functions.test.ts)

```TypeScript
function assertIsAdminUser(user: User | AdminUser): asserts user is AdminUser {
  //                                                └────┬────┘ └───┬───┘
  //                                                asserts 关键字   收窄目标
```

```TypeScript
const handleRequest = (user: User | AdminUser) => {
  assertIsAdminUser(user)
  // 能走到这里，说明user已经是AdminUser类型了
  void user.roles
}
```

### `overload`重载

入参形态分叉，用多套签名分别描述

[223-function-overloads.test.ts](./223-function-overloads.test.ts)

```typescript
// 多态签名
function sum(valuesOrA: { a: number; b: number }): number // 暴露给用户的函数签名
function sum(valuesOrA: number, b: number): number // 暴露给用户的函数签名
function sum(valuesOrA: { a: number; b: number } | number, b?: number): number {
	...
}
```

```typescript
// 对外只暴露这两个：
//   sum(valuesOrA: { a: number; b: number }): number
//   sum(valuesOrA: number, b: number): number
// 调用者【看不到】实现签名的 b?: number（可选）和联合类型！
```

#### 实现签名的规律

实现签名 = 把所有重载签名的对应参数「取并集(联合))」，把必选「降级为可选」

```
重载①: sum(valuesOrA: { a: number; b: number }): number
重载②: sum(valuesOrA: number, b: number): number
```

第 1 步：按「参数位置」对齐

| **位置**               | **重载① 的类型**           | **重载② 的类型** |
| ---------------------- | -------------------------- | ---------------- |
| 第 1 个参数`valuesOrA` | `{ a: number; b: number }` | `number`         |
| 第 2 个参数`b`         | （没有）                   | `number`         |

第 2 步：同一位置的类型「取并集」

- 第 1 个参数：① 是对象、② 是 number → **合成联合** `{ a: number; b: number } | number`
- 第 2 个参数：① 没有、② 是 number → 只有一种，但**因为①没这个参数，所以它必须可选** → `b?: number`

第 3 步：返回类型取一样的（几个重载返回都得一致）

两个重载都返回 `number` → 实现签名也返回 `number`。

最终得到:

```TypeScript
function sum(valuesOrA: { a: number; b: number } | number, b?: number): number
```

## 目录

- [x] Introduction to the Utilities Folder
- [x] Generic Functions Without Inference
- [x] Default Parameter Types for Generic Functions
- [x] Inference in Generic Functions
- [x] Type Parameter Constraints with Generic Functions
- [x] Combining Generic Types with Generic Functions
- [x] Multiple Type Arguments in Generic Functions
- [x] Using Type Predicates to Create Reusable Type Guards
- [x] Understanding Assertion Functions in TypeScript
- [x] Adapt a Function to Handle Different Types of Arguments
