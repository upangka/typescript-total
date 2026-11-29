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

### Lodash 类型定义分析

1. `import _ from "lodash"` → TS 解析到 `@types/lodash/index.d.ts`
2. 编译器扫到文件头这串指令`/// <reference path="./common/collection.d.ts" /> ` → 把 `common/*.d.ts` 全加载进来
3. 每个子文件执行 `declare module "../index"` + `interface LoDashStatic` 合并
4. 合并完，`LoDashStatic` 才长齐三百多个方法
5. 你敲 `_.` 才有补全

```TypeScript
// @types/lodash/common/util.d.ts
import _ = require("../index");      // ← ① 把 index 当模块引进来，本文件成为模块

declare module "../index" {          // ← ② 打开同一个 index 模块
  interface LoDashStatic {           // ← ③ 声明合并：接口同名，成员累加
    attempt(func: (...args: any[]) => TResult, ...args: any[]): TResult | Error;
  }
}
```

这一套的实际效果是：`@types` 把三百多个方法散在几十个文件里，每个文件各扩充一次，最后用户 `import _ from "lodash"`拿到的是一个合体完毕的`LoDashStatic`。**分治声明，合并使用。**

#### 理解`declare module "./index"`

现代方法，分治声明。[mini-modern/number.d.ts](./mini-modern/number.d.ts)

```TypeScript
import "./index"

declare module "./index" {
  interface MiniStatic {
    inc(n: number): number
    自定义方法(n: number): number
  }
}
```

现在类型提示真的有这个方法[23.declare-module.define.test.ts](./23.declare-module.define.test.ts)

```typescript
const r = mini.自定义方法(3)
```

## 根据Lodash提供的类型约束类型

[24-lodash-groupby.test.ts](./24-lodash-groupby.test.ts)

```typescript
const groupByAge = <T extends { age: number }>(array: T[]) => {
  // 约束过，T的元素始终有age属性
  const grouped = _.groupBy(array, "age")
  return grouped
}
```

## 目录

- [x] Where Do External Types Come From?
- [x] Extract Types to Extend an External Library
- [x] Navigating Lodash's Type Definitions
- [x] Finding Proper Type Arguments and Generics with Lodash
- [ ] Navigating Express's Type Definitions
- [ ] Add Query Params to an Express Request
- [ ] Browsing Zod's Types
- [ ] Create a Runtime and Type Safe Function with Generics and Zod
- [ ] Override External Library Types
