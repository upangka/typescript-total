# External Libraries

类型大致从四个地方流进我们的项目代码中

① 自己写/推断、② TS 自带 lib.d.ts、③ 库自带 .d.ts、④ @types 社区包

**Lodash 练读重载，Express 练填泛型参数，Zod 练 schema 反推类型**

## 核心

### 扩展第三方库类型

[23-extract-external-lib-types](./23-extract-external-lib-types.test.ts)

```TypeScript
type FetchUserFunc = typeof fetchUser

type ParametersOfFetchUser = Parameters<FetchUserFunc>

type ReturnTypeOfFetchUserWithFullName = Awaited<ReturnType<FetchUserFunc>> & {
  msg: string
}
```

## 目录

- [x] Where Do External Types Come From?
- [x] Extract Types to Extend an External Library
- [ ] Navigating Lodash's Type Definitions
- [ ] Finding Proper Type Arguments and Generics with Lodash
- [ ] Navigating Express's Type Definitions
- [ ] Add Query Params to an Express Request
- [ ] Browsing Zod's Types
- [ ] Create a Runtime and Type Safe Function with Generics and Zod
- [ ] Override External Library Types
