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

## 目录

- [x] Designing Your Types
- [x] Introduction to Generic Types
- [x] Generics with Multiple Type Parameters
- [x] Handle Errors with a Generic Result Type
- [x] Default Type Parameters in Generics
- [x] Add Constraints to a Type Parameter
- [ ] Build a Stricter Omit Type
- [ ] Template Literal Types in TypeScript
- [ ] Represent All Possible Type Combinations with Template Literals
- [ ] Derive Types with Mapped Types
- [ ] Remapping Keys in TypeScript Map Types
