# Type Helpers

TypeHelper泛型：就像是一个函数一样

## 核心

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

- [ ] Introducing Type Helpers
- [ ] Creating a Maybe Type Helper
- [ ] Ensure Type Safety in a Type Helper
- [ ] Create a Reusable Type Helper
- [ ] Optional Type Parameters in Type Helpers
- [ ] Functions as Constraints for Type Helpers
- [ ] Constraining Types for Anything but null or undefined
- [ ] Constraining Type Helpers to Non-Empty Arrays
- [ ] Explainer: Type Helpers in Redux
