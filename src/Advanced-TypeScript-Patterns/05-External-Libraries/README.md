# External Libraries

类型大致从四个地方流进我们的项目代码中

① 自己写/推断、② TS 自带 `lib.d.ts`、③ 库自带 `.d.ts`、④ @types 社区包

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

- `import _ from "lodash"` → TS 解析到 `@types/lodash/index.d.ts`
- 编译器扫到文件头这串指令`/// <reference path="./common/collection.d.ts" /> ` → 把 `common/*.d.ts` 全加载进来
- 每个子文件执行 `declare module "../index"` + `interface LoDashStatic` 合并
- 合并完，`LoDashStatic` 才长齐三百多个方法
- 你敲 `_.` 才有补全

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

### 根据Lodash提供的类型约束类型

[24-lodash-groupby.test.ts](./24-lodash-groupby.test.ts)

```typescript
const groupByAge = <T extends { age: number }>(array: T[]) => {
  // 约束过，T的元素始终有age属性
  const grouped = _.groupBy(array, "age")
  return grouped
}
```

### 深挖express类型

#### 🔥调用签名（call signature）

不带名字的 `interface` 成员 ——它叫调用签名（`call signature`）, 函数没有属性名，**它自己就是被调用的那个东西**。

[24.9-call-signature.ts](./24.9-call-signature.ts)

```typescript
interface MyFn {
  (name: string): any // ← 没有 key！这就是调用签名
}

declare const f: MyFn

f("hi")
```

##### ✅️重载

> 一个 interface 里堆多个无 key 的调用签名，就是函数重载

```typescript
declare const func: FBoth
interface FBoth {
  (name: string): boolean // 调用签名 ①
  (path: string, handler: () => void): number // 调用签名 ②
}

func("hello") // 匹配 ①，返回 any
func("/user", () => {}) // 匹配 ②，返回 number
```

#### 🔥函数交叉

[24.9-func-intersection.ts](./24.9-func-intersection.ts)

函数交叉 = 把多个调用签名堆到同一个函数上 = 重载

```TypeScript
type F1 = (name: string) => boolean
type F2 = (path: string, handler: () => void) => number

type FBoth = F1 & F2

declare const f: FBoth

f("hello") // ✅ 走 F1
f("/user", () => {}) // ✅ 走 F2，返回 number
```

#### 实战

[24.9-express-types.explainer.ts](./24.9-express-types.explainer.ts)

通过查看`RequestHandler`的类型中的泛型参数定义，跟踪这些泛型用在哪些属性上, 从而确定泛型**槽位**。从而定义自己的数据

> **凡是声明 query/params 为精确类型，就等于对编译器撒了个“我保证运行时有”的谎，函数体第一行必须真的去验证它** 。声明越精确，运行时欠的验证债越多。 生产中一般配置zod一起使用

```TypeScript
// /user/pkmer?id=20261129
const getUser: RequestHandler<
  {
    // params 路径参数
    name: string
  },
  {
    // response body
    id: string
    name: string
    msg: string
  },
  any,
  {
    // query 查询参数
    id: string
  }
> = (req, res) => {
  const id = req.query.id
  const name = req.params.name
  const now = dayjs()
  const msg = now.format("YYYY-MM-DD HH:mm:ss")
  console.log(">>>", msg)

  res.send({
    id,
    name,
    msg,
  })
}

app.get("/user/:name", getUser)
```

**`req.params`：路径参数 `req.query`：查询参数**

| 特性         | `req.params`                            | `req.query`                              |
| ------------ | --------------------------------------- | ---------------------------------------- |
| **数据来源** | URL 路径中的动态片段（路由占位符）      | URL 中`?`后面的键值对                    |
| **路由定义** | 必须在路由规则中显式声明，如`/user/:id` | 无需在路由中声明，属于附加的可选参数     |
| **示例 URL** | `/user/123`                             | `/search?q=express&page=2`               |
| **获取方式** | `req.params.id`→`"123"`                 | `req.query.q`→`"express"`                |
| **典型用途** | 定位唯一的资源（如文章 ID、用户 ID）    | 过滤、排序、分页、搜索（非核心查询逻辑） |
| **是否必填** | 通常为必填（缺失会导致路由无法匹配）    | 可选（不影响路由匹配）                   |

### Zod类型推断

核心思想：把 `schema: unknown` 换成 `schema: TSchema`，让 TS 从 schema 里把类型“反解”出来。

[zod-schema](../../zod-schema/README.md)

[26-usage-with-zod.test.ts](./26-usage-with-zod.test.ts)

```typescript
const makeZodSafeFunction = <TValue, TResult>(
  schema: z.ZodType<TValue>,
  func: (arg: TValue) => TResult,
) => {
  return (arg: TValue) => {
    const result = schema.parse(arg)
    return func(result)
  }
}

const addTwoNumbersArg = z.object({
  a: z.number(),
  b: z.number(),
})

const addTwoNumbers = makeZodSafeFunction(
  addTwoNumbersArg,
  (args) => args.a + args.b,
)
```

```typescript
interface ZodType<
  out Output = unknown,        // ① 输出类型
  out Input = unknown,         // ② 输入类型
  out Internals extends core.$ZodTypeInternals<Output, Input>   // ③ 内部实现
    = core.$ZodTypeInternals<Output, Input>
>
```

1. `z.infer<typeof s>` = 拿 Output（第二个思路里的"解析后类型"）
2. `z.input<typeof s>` = 拿 Input（"解析前类型"）
3. `Internals` 和你无关，看不见它就行

---

### 模块增强

覆盖已有库的函数签名类型

1. [lodash](#根据lodash提供的类型约束类型) 那轮能增强成功，是因为 `LoDashStatic` 是个 `interface`（类型容器），往里塞成员是「合并」，合法。
2. 这里要改的是 `getAnimatingState` 这个函数值的返回类型，而它在 `.ts` 源码里已存在——增强盖不动值

> [fake-animation-lib](./fake-animation-lib/index.ts)是个可编辑的 `.ts` 源文件,里面已经有 getAnimatingState 这个值了。模块增强对「已存在的值」只能合并、不能重新声明一个同名 `const`

[26.5-override-external-lib-types.test.ts](./26.5-override-external-lib-types.test.ts)

[override-fake-animation-lib.d.ts](./override-fake-animation-lib.d.ts)原本的样子如下：(本项目中添加了别名来模仿效果)

```typescript
declare module "fake-animation-lib-solution" {
  export type AnimatingState =
    "before-animation" | "animating" | "after-animation"
  export function getAnimatingState(): AnimatingState
}
```

## 目录

- [x] Where Do External Types Come From?
- [x] Extract Types to Extend an External Library
- [x] Navigating Lodash's Type Definitions
- [x] Finding Proper Type Arguments and Generics with Lodash
- [x] Navigating Express's Type Definitions
- [x] Add Query Params to an Express Request
- [x] Browsing Zod's Types
- [x] Create a Runtime and Type Safe Function with Generics and Zod
- [x] Override External Library Types
