# Deriving Types From Values

## 重点

> 基于单一事实来源（Single Soures of Truth），派生(derive)出其他类型

单源真理（Single Source of Truth）：对象改了，类型自动更新，不用手写 repeat

## 核心

### `keyof`

如流水一样将key提取出来

[125-keyof.test.ts](./125-keyof.test.ts)

```TypeScript
interface FormValues {
  name: string
  email: string
  password: string
}

type InputsType = Record<
  keyof FormValues,  // 如流水一样key提取出来
  {
    initialValue: string
    label: string
  }
>
```

### `typeof`👍

`typeof` 不是 JS 的 `typeof`（那个返回 "object" 等类型的字符串），是 TS 的`类型查询` [126-typeof-keyword.test.ts](./126-typeof-keyword.test.ts)

`typeof`就像是一个时空之门：连通着值系统和类型系统

```typescript
// index.ts
const id = Symbol("user id")
// 类型系统
type extype = typeof id
// 值系统
const exvalue = typeof id

// -----------------------------------

//  转换后
const id = Symbol("user id")
// 值系统
const exvalue = typeof id
```

1. `typeof` work on value
2. `keyof` work on type

```typescript
type Configurations = typeof configurations
type Environment = keyof Configurations
```

`typeof`只能用作标示符，不能作用在运算

```typescript
type Ex = typeof (Promise.resolve(3))
//               ↑ 括号 + 函数调用 = 表达式，不是名字 → 炸❌

const p = Promise.resolve(3)   // 值先落到一个名字上
type Ex = typeof p             // ✅ Promise<number>

//  类型层 typeof：类型查询，只吃标识符，返回类型
type Ex = typeof p            // ✅ p 是名字
type Ex = typeof (1 + 2)      // ❌ 表达式，炸
type Ex = typeof (foo())      // ❌ 函数调用，炸
```

### Class作为类型

类名本身就是类型（TS 里 class 声明同时产生“值”和“类型”两个身份） [129-classes-cross-value-and-type-world.test.ts](./129-classes-cross-value-and-type-world.test.ts)

### 值与类型同名共存✅

同名不冲突，是因为 TS 有`声明空间`这回事：`const` 占的是值空间，`type` 占的是类型空间，两个空间互不干扰，所以同名合法。

[131-naming-values-and-types-the-same.explainer.1.ts](./131-naming-values-and-types-the-same.explainer.1.ts)

```TypeScript
export const Logger = { log: ..., info: ... };  // 值空间：一个对，叫 Logger
export type Logger = typeof Logger;              // 类型空间：一个形状，也叫 Logger
```

使用: 同一个名字，两种身份
[131-naming-values-and-types-the-same.explainer.2.ts](./131-naming-values-and-types-the-same.explainer.2.ts)

```typescript
import { Logger } from "./logger"

Logger.log("hi") // ← 当值用：走值空间的 const Logger
const x: Logger = Logger // ← 当类型用：走类型空间的 type Logger
```

### `Parameters`

TS内置了一个工具类型`Parameters` 从一个函数类型 T 中，提取出它的参数列表，返回一个元组类型。[132-parameters-type-helper.test.ts](./132-parameters-type-helper.test.ts)

### `ReturnType`

`ReturnType<T>` 是 TS 内置工具类型，传入一个函数类型 T，返回这个函数的返回值类型；[133-return-type.test.ts](./133-return-type.test.ts)

#### `Awaited`

拆掉 `Promise` 包装 [134-awaited-type-helper.test.ts](./134-awaited-type-helper.test.ts)

### `Indexed Access Types`（索引访问类型）

用 `Type["key"]` 的方括号语法，从对象类型里按键名取出对应属性的类型 [135-indexed-access-types.test.ts](./135-indexed-access-types.test.ts)

#### 联合键

方括号里传联合，它会把每个成员分别取一遍，再把结果合起来 [136-pass-unions-to-indexed-access-types.test.ts](./136-pass-unions-to-indexed-access-types.test.ts)

```TypeScript
type Key = "PLANNED_ONE_ON_ONE" | "PLANNED_SELF_DIRECTED"
type PlannedPrograms = ProgramModeMap[Key]
```

#### 访问所有键

[137-pass-keyof-into-an-indexed-access-type.test.ts](./137-pass-keyof-into-an-indexed-access-type.test.ts)

`可以用来替代enum`

```typescript
// type ProgramModeMap = typeof programModeEnumMap
// type AllPrograms = ProgramModeMap[keyof ProgramModeMap]

type AllPrograms = (typeof programModeEnumMap)[keyof typeof programModeEnumMap]
```

#### 数组(`as const`)`[number]`

从`as const`数组中创建联合类型

[138-create-a-union-from-an-as-const-array.test.ts](./138-create-a-union-from-an-as-const-array.test.ts)

```typescript
export const programModes = [
  "group",
  "announcement",
  "1on1",
  "selfDirected",
  "planned1on1",
  "plannedSelfDirected",
] as const

type AllPrograms = (typeof programModes)[number]
```

## 目录

- [x] Introduction to Deriving Types in TypeScript
- [x] The keyof Operator
- [x] The typeof Operator
- [x] No Creating Runtime Values from Types
- [x] Deriving Types with Classes
- [x] Enums as Types and Values in TypeScript
- [x] The this Keyword in TypeScript
- [x] Using the Same Name for Values and Types in TypeScript
- [x] Creating Types from Complex Function Parameters
- [x] Extracting Return Types from Functions
- [x] Extract the Return Type from an Async Function
- [x] Access Specific Values in an as const Object
- [x] Pass a Union to an Indexed Access Type
- [x] Extract a Union of All Values from an Object
- [x] Create a Union from an as const Array
