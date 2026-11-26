# Designing Your Types

## 核心

### Generics

[204-intro-to-generic-types.test.ts](./204-intro-to-generic-types.test.ts)

`DataShape` 是个「接收一个类型、返回一个类型」的**类型函数**

```TypeScript
// 定义：接收一个类型返回一个类型
type DataShape<TData> =
  | {
      data: TData
    }
  | ErrorShape

// 使用
type UserDataShape = DataShape<{
  id: string
  name: string
  email: string
}>

type PostDataShape = DataShape<{
  id: string
  title: string
  body: string
}>
```

优化版本更加简洁

```typescript
type SuccessData<TData> = { data: TData }
type DataShape<TData> = SuccessData<TData> | ErrorShape
```

#### 多个类型参数

[205-multiple-type-parameters](./205-multiple-type-parameters.test.ts)

```TypeScript
type PromiseFunc<TInput, TOutput> = (input: TInput) => Promise<TOutput>
```

#### 正确数据与错误数据

[206-result-type](./206-result-type.test.ts)

```typescript
// 返回类型的转化
const createRandomNumber: () => Result<number, Error>

/**
type Ex = {
    success: true;
    data: number;
} | {
    success: false;
    error: Error;
}
*/
type Ex = ReturnType<typeof createRandomNumber>
```

#### 默认类型

[207-default-type-parameters](./207-default-type-parameters.test.ts)

顺序上跟 `JS` 函数默认参数的规则（按位置传参）一模一样, 这里再次印证了泛型就像函数一样。

```typescript
type Result<TData, TError = Error> = SuccessResult<TData> | ErrorResult<TError>
```

#### 类型约束

[208-type-parameter-constraints](./208-type-parameter-constraints.test.ts)

这里的 `message` 是约束形状的一部分——你在要求「传进来的类型，必须有一个叫 message、类型是 string 的字段」。名字固定，是因为要**对齐**的是真实存在的东西

```typescript
// 同时约束key的字段形成和类型
// 为了「敢用 .message」
type Result<TResult, TError extends { message: string } = Error> =
  | {
      success: true
      data: TResult
    }
  | {
      success: false
      error: TError
    }
```

##### StrictOmit✅️

改造Omit

[209-tighter-version-of-omit](./209-tighter-version-of-omit.test.ts)

```typescript
type StrictOmit<T, K extends keyof T> = Omit<T, K>
```

### 模板字面量类型

Template Literal Types In TypeScript: 用 JS 模板字符串的写法，在类型层面造字符串类型

- `/` —— 字面量部分，写死，必须以斜杠开头
- `${string}` —— 插值位，但这里插的不是值，是类型 string（任意字符串）
  合起来： \`/${string}\` = 「所有以 `/` 开头的字符串」这个类型集合

[210-template-literal-types](./210-template-literal-types.test.ts)

```typescript
type AbsoluteRoute = `/${string}`
```

#### 联合的分配（distribution）

模板字面量里，只要 `${}` 中插的是联合类型，TS 就会把每个联合「拆开、两两配对」，产生笛卡尔积（Cartesian product）。

[211-passing-unions-to-template-literal-types](./211-passing-unions-to-template-literal-types.test.ts)

```TypeScript
type BreadType = "rye" | "brown" | "white"
type Filling = "cheese" | "ham" | "salami"

/*
生成的类型： 笛卡尔积
type Sandwich =
  | "rye sandwich with cheese"
  | "rye sandwich with ham"
  | "rye sandwich with salami"
  | "brown sandwich with cheese"
  | "brown sandwich with ham"
  | "brown sandwich with salami"
  | "white sandwich with cheese"
  | "white sandwich with ham"
*/

// 顺序以及空格要注意
type Sandwich = `${BreadType} sandwich with ${Filling}`
```

### Mapped Types👍

将一种类型派生为另外一种类型（Derive Types with Mapped Types）

[212-mapped-types](./212-mapped-types.test.ts)

```typescript
interface Attributes {
  firstName: string
  lastName: string
  age: number
}

/*
type AttributeGetters = {
    firstName: () => string;
    lastName: () => string;
    age: () => number;
}
 */
type AttributeGetters = {
  [K in keyof Attributes]: () => Attributes[K]
}
```

#### `as` in mapped types👍👍

映射类型 + 模板字面量 + `Capitalize`内置工具 + `as`子句

[213-as-in-mapped-types](./213-as-in-mapped-types.test.ts)

```typescript
// type NewAttributeKeys = "getFirstName" | "getLastName" | "getAge"
type NewAttributeKeys = `get${Capitalize<keyof Attributes>}`

/*
type AttributeGetters = {
    getFirstName: () => string;
    getLastName: () => string;
    getAge: () => number;
}
 */
type AttributeGetters = {
  [K in keyof Attributes as `get${Capitalize<K>}`]: () => Attributes[K]
}
```

```TypeScript
[K in keyof Attributes as `get${Capitalize<K>}`]
 └─┬─┘ └──────┬──────┘    └────────┬────────┘
   │      ① 取键联合              ③ 重映射新键名
   │      "firstName"|"lastName"|"age"   `get${Capitalize<K>}`
   │
   └── ② 遍历：K 每轮是具体键
```

## 目录

- [x] Designing Your Types
- [x] Introduction to Generic Types
- [x] Generics with Multiple Type Parameters
- [x] Handle Errors with a Generic Result Type
- [x] Default Type Parameters in Generics
- [x] Add Constraints to a Type Parameter
- [x] Build a Stricter Omit Type
- [x] Template Literal Types in TypeScript
- [x] Represent All Possible Type Combinations with Template Literals
- [x] Derive Types with Mapped Types
- [x] Remapping Keys in TypeScript Map Types
