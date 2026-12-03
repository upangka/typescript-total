# The Art of Type Arguments

下钻

## 核心

### 🔥下钻提取类型

Generics at Different Levels

下钻（Deeply Extracted Type）： 顺着嵌套结构一层层往下戳，戳到最底下那个位置，把它的类型抽出来

[12-generics-at-different-levels.test.ts](./12-generics-at-different-levels.test.ts)

```TypeScript
const getHomePageFeatureFlags = <THomePageConfig>(
  config: {
    rawConfig: {
      featureFlags: {
        homePage: THomePageConfig // 下钻到底层做类型提取
      }
    }
  },
  override: (flags: THomePageConfig) => THomePageConfig,
) => {
  return override(config.rawConfig.featureFlags.homePage)
}
```

### Typed Object keys

[13-typed-object-keys.test.ts](./13-typed-object-keys.test.ts)

```typescript
// 第一种方法比较好理解
const typedObjectKeys = <T extends object>(obj: T) => {
  return Object.keys(obj) as Array<keyof T>
}

// 第二种方法，流程见ascii贯通图
// obj: Record<TKey, any> = { [P in TKey]: any } 其实解开Record的定义就知道TKeys就是union
const typedObjectKeys = <TKey extends string>(obj: Record<TKey, any>) => {
  return Object.keys(obj) as Array<TKey>
}
```

```typescript
┌──────────────────────────────────────────────────────────────────────┐
 │  typedObjectKeys<TKey> — TKey 从 Record 的键位被挖出，穿 as 吐成数组 │
 └──────────────────────────────────────────────────────────────────────┘

  typedObjectKeys = <TKey extends string>(obj: Record<TKey, any>) => {...}
  └─ TKey 是那根线：绑在 obj 的【键位】上，吐在 Array<TKey> 上 —— 同一占位符

  ══════════════ 第 1 段：调用处，线在 Record 键位被「挖出」══════════════

  typedObjectKeys({ a: 1, b: 2 })
        │
        │  ① 形参 obj: Record<TKey, any> = { [P in TKey]: any }
        │     拿实参 { a: number; b: number } 对着形状比对
        ▼
  ┌───────────────────────────────────────────────────────────────────┐
  │  Record<TKey, any> 对上 { a: 1, b: 2 }                              │
  │    → 这是个映射类型，键位就是 TKey                                   │
  │    → 实参有哪些键？ "a" | "b"                                        │
  │  ⟹ TKey 被推断为 "a" | "b"        ← ★线在键位被挖出、染上色★        │
  │     （约束 extends string 保证只认 string 键，挡掉 symbol/number）  │
  └───────────────────────────────────────────────────────────────────┘
        │  TKey = "a" | "b" 已定型
        ▼
  ══════════════ 第 2 段：函数体内，线穿 as ══════════════

  ┌───────────────────────────────────────────────────────────────────┐
  │  Object.keys(obj)                                                    │
  │     → 运行时真返回 string[]（键名数组 ["a","b"]）                     │
  │     → 但 TS 给的静态类型是 string[]  ← 值轨真、类型轨宽              │
  │                                                                       │
  │  ... as Array<TKey>                                                   │
  │     → as 一刀把 string[] 【断言】成 Array<"a" | "b">                  │
  │     → 类型轨：钉死为 Array<TKey> ✅                                   │
  │     → 值轨：as 啥也没干，运行还是那串 string ⚠️（只是「骗」过去）    │
  └───────────────────────────────────────────────────────────────────┘
        │  返回 Array<TKey> = Array<"a" | "b">
        ▼
  ══════════════ 第 3 段：吐到 result1 ══════════════

  const result1 = typedObjectKeys({ a: 1, b: 2 })
        │
        ▼
  result1: Array<"a" | "b">      ✅ 跟测试期望一字不差
```

### 🔥泛型约束为函数（高阶函数的泛型案例）

Make a Generic Wrapper for a Function

[14-safe-function.test.ts](./14-safe-function.test.ts) 提取传入的函数的参数和返回值，返回另外一个函数，这个返回的函数使用了传入函数的参数和返回值类型。高阶函数的类型系统。

```TypeScript
<TFunc extends (...args: any) => any>(func: TFunc) => (
  ...args: Parameters<TFunc>        // ← 挖「入参」
): ...ReturnType<TFunc> ...         // ← 挖「返回值」
```

所有内容都被映射到对应的槽位上,欣赏一下下面优秀的方案

```typescript
const makeSafe =
  <TFunc extends (...args: any) => any>(func: TFunc) =>
  (
    ...args: Parameters<TFunc>
  ):
    | {
        type: "success"
        result: ReturnType<TFunc>
      }
    | {
        type: "failure"
        error: Error
      } => {
    try {
      const result = func(...args)

      return {
        type: "success",
        result,
      }
    } catch (e) {
      return {
        type: "failure",
        error: e as Error,
      }
    }
  }
```

---

另外一种解法[14.1-safe-function.test.ts](./14.1-safe-function.test.ts),把 P、R 直接钉在函数签名的「入参位」和「返回位」上

```typescript
<P extends any[], R>(func: (...args: P) => R) => (
  ...args: P        // ← P 直接就是入参元组
): ... R ...        // ← R 直接就是返回类型
```

```typescript
const makeSafe =
  <P extends any[], R>(func: (...args: P) => R) =>
  (
    ...args: P
  ):
    | {
        type: "success"
        result: R
      }
    | {
        type: "failure"
        error: Error
      } => {
    try {
      const result = func(...args)

      return {
        type: "success",
        result,
      }
    } catch (e) {
      return {
        type: "failure",
        error: e as Error,
      }
    }
  }
```

## 目录

- [x] Generics at Different Levels
- [x] Typed Object Keys
- [x] Make a Generic Wrapper for a Function
- [x] Understand Literal Inference in Generics
- [x] Understand Generic Inference When Using Objects as Arguments
- [x] Inferring Literal Types from any Basic Type
- [x] Infer the Type of an Array Member
- [x] Generics in a Class Names Creator
- [x] Generics in React Query
