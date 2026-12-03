# The Art of Type Arguments

下钻，捕获整体，下钻直接提取

[Generics in a Class Names Creator/Tailwindcss](./16-class-names-creator.test.ts)

```TypeScript
// 捕获整体
const createClassNamesFactory =
  <TContainer extends Record<string, string>>(classes: TContainer) =>
  (type: keyof TContainer, ...otherClasses: string[]) => {
    const classList = [classes[type], ...otherClasses]
    return classList.join(" ")
  }

// 下钻直接提取，联合类型
const createClassNamesFactory =
  <TKey extends string>(classes: Record<TKey, string>) =>
  (type: TKey, ...otherClasses: string[]) => {
    const classList = [classes[type], ...otherClasses]
    return classList.join(" ")
  }
```

## 核心

| 内容                                                           | 代码                                                                                                                     | 等级 |
| :------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------- | ---- |
| ✅️Generics at Different Levels                                 | [12-generics-at-different-levels.test.ts](./12-generics-at-different-levels.test.ts)                                     | 5    |
| ✅️Typed Object Keys                                            | [13-typed-object-keys.test.ts](./13-typed-object-keys.test.ts)                                                           | 5    |
| ✅️Make a Generic Wrapper for a Function                        | [14-safe-function.test.ts](./14-safe-function.test.ts) `<br>` [14.1-safe-function.test.ts](./14.1-safe-function.test.ts) | 5    |
| ✅️Understand Literal Inference in Generics                     | [14.5-literal-inference.test.ts](./14.5-literal-inference.test.ts)                                                       | 4    |
| ✅️Understand Generic Inference When Using Objects as Arguments | [14.6-literal-inference-on-arguments.test.ts](./14.6-literal-inference-on-arguments.test.ts)                             | 4    |
| ✅️Inferring Literal Types from any Basic Type                  | [14.7-string-number-union.test.ts](./14.7-string-number-union.test.ts)                                                   | 5    |
| ✅️Infer the Type of an Array Member                            | [15-array-or-array-member-in-generics.test.ts](./15-array-or-array-member-in-generics.test.ts)                           | 5    |
| ✅️Generics in a Class Names Creator                            | [16-class-names-creator.test.ts](./16-class-names-creator.test.ts)                                                       | 5    |
| ✅️Generics in React Query                                      |                                                                                                                          |      |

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

Record<TKey,any>这里的TKey能推断出来和[#推断数组元素类型](#推断数组元素类型)原理一样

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

### ✅️Literal Inference in Generics

**规律：**

> **裸返回类型参数 → 保字面量；包装进对象/数组（落到可变属性位）→ 拓宽；但只要给类型参数加上原始类型约束（`extends string`/`number`/`boolean`），哪怕包在对象里，也会重新收窄回字面量**。
> [01-Intro-to-Generics#extends收窄](../01-Intro-to-Generics/README.md)

[14.5-literal-inference.test.ts](./14.5-literal-inference.test.ts)

| **函数**                               | **返回形态** | **约束**         | **结果**             |
| -------------------------------------- | ------------ | ---------------- | -------------------- |
| `returnsValueOnly`                     | 裸`T`        | 无               | `"a"`✅ 保留         |
| `returnsValueInAnObject`               | 包进对象属性 | 无               | `{t: string}`⚠️ 拓宽 |
| `returnsValueInAnObjectWithConstraint` | 包进对象属性 | `extends string` | `{t: "abc"}`✅ 保留  |

#### 对象obj作为参数的推断

[14.6-literal-inference-on-arguments.test.ts](./14.6-literal-inference-on-arguments.test.ts)

| **函数 / 调用**                                            | **T 被推断的位置**        | **约束在哪**                              | **`as const`** | **结果**          |
| ---------------------------------------------------------- | ------------------------- | ----------------------------------------- | -------------- | ----------------- |
| `acceptsValueOnly("a")`                                    | 裸参数位                  | 无                                        | 无             | `"a"`✅ 保留      |
| `acceptsValueInAnObject({input:"abc"})`                    | 对象**属性位**`obj.input` | 无                                        | 无             | `string`⚠️ 拓宽   |
| `acceptsValueInAnObject({input:"abc"} as const)`           | 同上，但实参被锁          | 无                                        | ✅             | `"abc"`✅ 保留    |
| `acceptsValueInAnObjectFieldWithConstraint({input:"abc"})` | 对象属性位                | **`T extends string`** （钉在字段上）     | 无             | `"abc"`✅ 保留    |
| `acceptsValueWithObjectConstraint({input:"abc"})`          | 整个对象`T`               | `T extends {input: string}`（钉在对象上） | 无             | `string`⚠️ 拓宽   |
| `acceptsValueWithObjectConstraint({...} as const)`         | 同上                      | 同上                                      | ✅             | `string`⚠️ 仍拓宽 |

### 🔥推断数组元素类型

[15-array-or-array-member-in-generics.test.ts](./15-array-or-array-member-in-generics.test.ts)

与上面[typed-object-keys使用Recordtkey,any](#typed-object-keys)差不多，**直接泛型占位能够赋值给数组的元素的联合类型**

```TypeScript
// 直接泛型占位能够赋值给数组的元素的联合类型，和Record那里差不多
const makeStatus = <TElement extends string>(statuses: TElement[]) => {
  return statuses
}
// const statuses: ("INFO" | "DEBUG" | "ERROR" | "WARNING")[]
const statuses = makeStatus(["INFO", "DEBUG", "ERROR", "WARNING"])
```

### 🔥Tailwindcss

[Generics in a Class Names Creator](./16-class-names-creator.test.ts) - 本质上也是高阶函数/(闭包很明显)

模拟Tailwind的味道

1. 味道一：变体（variant）映射。 Tailwind 组件库里你常写 variant: { primary: "bg-blue-500", secondary: "bg-gray-500" }，然后 getBg("primary") 取出对应类名。这题的 classes 对象就是这个变体字典：

```typescript
createClassNamesFactory({
  primary: "bg-blue-500", // ← 变体名 → 类名，跟 cva 的 variants 一个形状
  secondary: "bg-gray-500",
})
```

2. 味道二：基础类名 + 附加类名拼接。 Tailwind 里 cn("bg-blue-500", "text-white", "rounded") 这种拼 class 的操作（clsx/twMerge 干的事），这题用 ...otherClasses + join(" ") 复刻了：

```typescript
getBg("primary", "text-white", "rounded", "p-4")
// → "bg-blue-500 text-white rounded p-4"   ← 变体类名打底，后面随便追加
```

[16-class-names-creator.test.ts](./16-class-names-creator.test.ts)

直接`TContainer`整体捕获`classes: TContainer`，再`keyof TContainer`提取细节,比较直观

```TypeScript
const createClassNamesFactory =
  <TContainer extends Record<string, string>>(classes: TContainer) =>
  (type: keyof TContainer, ...otherClasses: string[]) => {
    const classList = [classes[type], ...otherClasses]
    return classList.join(" ")
  }
```

---

`classes: Record<TKey, string>` 直接下钻内部，直接捕获所有key的联合类型，一步到位

```typescript
const createClassNamesFactory =
  <TKey extends string>(classes: Record<TKey, string>) =>
  (type: TKey, ...otherClasses: string[]) => {
    const classList = [classes[type], ...otherClasses]
    return classList.join(" ")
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
