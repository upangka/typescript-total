# Type Helpers

TypeHelper泛型：就像是一个函数一样。泛型类和泛型函数则不一样，两个概念

## 核心

| 内容                                                    | 代码                                                                                                                                | 等级 |
| :------------------------------------------------------ | :---------------------------------------------------------------------------------------------------------------------------------- | ---- |
| ✅️Introducing Type Helpers                              | [20-type-helpers-pattern.test.ts](./20-type-helpers-pattern.test.ts)                                                                | 3    |
| ✅️Creating a Maybe Type Helper                          | [20.1-maybe.test.ts](./20.1-maybe.test.ts)                                                                                          | 5    |
| ✅️Ensure Type Safety in a Type Helper                   | [20.2-constraints.test.ts](./20.2-constraints.test.ts)                                                                              | 3    |
| ✅️Create a Reusable Type Helper                         | [20.3-multiple.test.ts](./20.3-multiple.test.ts)                                                                                    | 3    |
| ✅️Optional Type Parameters in Type Helpers              | [20.4-defaults-question-mark.test.ts](./20.4-defaults-question-mark.test.ts) <br />[20.4-defaults.test.ts](./20.4-defaults.test.ts) | 5    |
| ✅️Functions as Constraints for Type Helpers             | [20.5-function-constraints.test.ts](./20.5-function-constraints.test.ts)                                                            | 5    |
| ✅️Constraining Types for Anything but null or undefined | [20.6-not-undefined-or-null-constraint.test.ts](./20.6-not-undefined-or-null-constraint.test.ts)                                    | 2    |
| ✅️Constraining Type Helpers to Non-Empty Arrays         | [20.7-non-empty-array.test.ts](./20.7-non-empty-array.test.ts)                                                                      | 5    |
| ✅️Explainer: Type Helpers in Redux                      |                                                                                                                                     |      |

### Optional Type Parameters in Type Helpers

1. [20.4-defaults-question-mark.test.ts](./20.4-defaults-question-mark.test.ts)
2. [20.4-defaults.test.ts](./20.4-defaults.test.ts)

```TypeScript
// 写法一
type CreateDataShape<TData, TError extends MayBeError = undefined> = {
  data: TData
  error: TError   // 属性必存在
}

type A = CreateDataShape<string>          // error: undefined
type B = CreateDataShape<string, Error>   // error: Error

// 写法二
type CreateDataShape<TData, TError extends Error> = {
  data: TData
  error?: TError  // 属性可选
}

type C = CreateDataShape<string>          // error?: Error | undefined
type D = CreateDataShape<string, Error>   // error?: Error | undefined
```

## 目录

- [x] Introducing Type Helpers
- [x] Creating a Maybe Type Helper
- [x] Ensure Type Safety in a Type Helper
- [x] Create a Reusable Type Helper
- [x] Optional Type Parameters in Type Helpers
- [x] Functions as Constraints for Type Helpers
- [x] Constraining Types for Anything but null or undefined
- [x] Constraining Type Helpers to Non-Empty Arrays
- [x] Explainer: Type Helpers in Redux
