# Challenges

泛型贯通，捕获值类型

## 核心

### Global对象上添加动态属性

运行时往全局塞东西立刻反应两件事：

1. `Object.assign` 管运行时，
2. `declare global { interface X }`

管编译期，俩得手动对齐

[31-merge-dynamic-object-with-global.test.ts](./31-merge-dynamic-object-with-global.test.ts)

`interface A extends B` 里这个 B，TS 要的不是"必须是 interface"，而是**必须是一个带静态已知成员的对象类型、或这种对象类型的交叉类型**。谁满足这个条件谁就能挂上去。能站这个位置的：

1. 一个 interface ✅（最常见）
2. 一个 class ✅
3. 一个解析成对象类型的 type alias ✅（这个案例使用）
4. 一个对象类型的交叉 A & B ✅

```typescript
// 管运行时
Object.assign(window, addAllOfThisToWindow)

// 管编译类型
declare global {
  type TStuffToAdd = typeof addAllOfThisToWindow
  interface Window extends TStuffToAdd {}
}
```

#### `Object.assign`

```JavaScript
Object.assign(window, {
  // 属性
  APP_NAME: "MyApp",
  APP_VERSION: "1.0.0",
  DEBUG: true,

  // 方法
  log(msg) {
    console.log(`[${this.APP_NAME}] ${msg}`)
  },

  getTimestamp() {
    return new Date().toISOString()
  },

  // 工具函数
  utils: {
    formatDate(date) {
      return date.toLocaleDateString()
    },
  },
})

// 使用（可以直接访问，因为 window 是全局对象）
APP_NAME // 'MyApp'
log("hello") // [MyApp] hello
getTimestamp()
utils.formatDate(new Date())
```

### 🔥收窄数组

[32-narrow-with-arrays.test.ts](./32-narrow-with-arrays.test.ts)

```typescript
export const wrapFruit = <const TFruits extends ReadonlyArray<Fruit>>(
  fruits: TFruits,
) => {
  const getFruit = <TName extends TFruits[number]["name"]>(name: TName) => {
    return fruits.find((fruit) => fruit.name === name) as Extract<
      TFruits[number],
      { name: TName }
    >
  }

  return {
    getFruit,
  }
}
```

```
┌────────────────────────────┐
                │  输入：具名元组 TFruits     │
                │  readonly [                │
                │    { name:"apple",  price:1 },
                │    { name:"banana", price:2 }
                │  ]                          │
                └─────────────┬──────────────┘
                              │
                              ▼
            ┌─────────────────────────────────────┐
            │  ① 取全部元素：TFruits[number]       │
            │                                     │
            │  {name:"apple",  price:1}           │
            │  |                                  │
            │  {name:"banana", price:2}           │
            └──────────────┬──────────────────────┘
                           │
              ┌────────────┴────────────┐
              ▼                         ▼
 ┌────────────────────────────┐  ┌────────────────────────────┐
 │  ② 取 name 联合             │  │  ③ 按 name 过滤元素        │
 │  TFruits[number]["name"]   │  │  Extract<                  │
 │                            │  │    TFruits[number],        │
 │  "apple" | "banana"        │  │    { name: TName }         │
 └──────────────┬─────────────┘  │  >                         │
                │                └──────────────┬─────────────┘
                ▼                               ▼
 ┌────────────────────────────┐  ┌────────────────────────────┐
 │  参数约束                    │  │  返回值类型                 │
 │  TName extends "apple"      │  │  "banana" →               │
 │          | "banana"         │  │    {name:"banana",        │
 │                            │  │     price:2}               │
 │  getFruit("apple")  ✓      │  └────────────────────────────┘
 │  getFruit("banana") ✓      │
 │  getFruit("xxx")     ✗     │
 └────────────────────────────┘

调用：fruits.getFruit("banana")
            │              │
            ▼              ▼
       参数走 ②           返回值走 ③
```

- `En = Ex[number]` → 元素联合，对。这就是 `TFruits[number]` 干的活。
- `Rp = Ex[number]["name"] → "apple" | "banana"`，对。这就是你 getFruit 入参 TName 的约束来源，not-allowed 进不来就靠它。
- `Rr = Extract<Ex[number], { name: "banana" }>` → 精确剩 banana 那一条，对。这就是返回值的 `Extract<TFruits[number], { name: TName }>`。

```TypeScript
// 模拟从值提取的类型
type Ex = readonly [
  {
    readonly name: "apple"
    readonly price: 1
  },
  {
    readonly name: "banana"
    readonly price: 2
  },
]

/* type En:
{readonly name: "apple";readonly price: 1;}
| {readonly name: "banana";readonly price: 2;}
*/

type En = Ex[number]
// Rp 类型： type Rx = "apple" | "banana" 确定方法参数
type Rp = Ex[number]["name"]

// 确定返回值类型 {readonly name: "banana";readonly price: 2;}
type Rr = Extract<Ex[number], { name: "banana" }>
```

#### ✅️Extract

[`Pick/Omit/Required/Partial`](../../01-TypeScript-Pro-Essentials/04-Objects/README.md) 都是在对象类型上按「键」操作——挑键、删键、改键的可选性。
`Extract` 不管键，它在联合类型上按「能不能赋值给」筛选成员。一个动对象的字段，一个动**联合的分支**。

> 关键是 `T extends U ? ... : ...` 写在裸类型参数 T 上，会触发「**分布式条件类型**」——T 是联合时，TS 把联合拆成单个成员，挨个代入判断，再把结果拼回去。

```typescript
type Extract<T, U> = T extends U ? T : never
```

```typescript
type A = Extract<"a" | "b" | "c", "a" | "b">
// 展开过程：
//   "a" extends "a"|"b" ? "a" : never  → "a"
//   "b" extends "a"|"b" ? "b" : never  → "b"
//   "c" extends "a"|"b" ? "c" : never  → never
//   never 在联合里会被吞掉
// → "a" | "b"

type E = Extract<
  | { a: 1; extra: "something ..." }
  | { b: 2; extra: "something ..." }
  | { c: 3; extra: "something ..." },
  { a: 1 }
> // { a: 1;extra: "something ..."; }
```

### 🔥类型和运行时安全

这里的 `query/body` 是从 HTTP 请求来的，运行时才有值，编译期你根本不知道里面是啥。 靠什么焊？靠 Zod——parse 管运行时校验，z.infer 管编译期抽类型，一个 schema 身兼两职。这就是它跟 as 硬掰的本质区别：as 是你撒谎，z.infer 是 schema 说了算、还附赠运行时真去验。

基本上基于`z.ZodType`[zod类型推断](../05-External-Libraries/README.md#zod类型推断) 先提取类型，如果因为`query?: z.ZodType<TQuery>`提取不出TQuery类型的时候，使用默认值any，就能通过第二个测试。

> `z.ZodType<提取类型>` + 泛型默认值

先弄清楚这个**高阶函数/装饰器模式**的核心结构： `makeTypeSafeHandler` 本身不是一个 handler，它是一个"handler 工厂"——你喂给它一个 handler，它吐出一个新的 handler。

```typescript
const makeTypeSafeHandler = (config, handler) => {
  return (req, res, next) => {
    // 1. 先用 config 里的 zod schema 校验 req.query / req.body
    // 2. 校验通过后，再调用传入的 handler
  }
}

app.get(
  "/users",
  makeTypeSafeHandler(   // ← 注意这里直接调用了！调用后返回一个 RequestHandler
    { query: ..., body: ... },   // 第一个参数：配置
    (req, res) => { ... }        // 第二个参数：你的业务 handler
  )
)
```

---

解决方案： [33-zod-with-express.test.ts](./33-zod-with-express.test.ts)

```typescript
const makeTypeSafeHandler = <TQuery = any, TBody = any>(
  config: {
    query?: z.ZodType<TQuery>
    body?: z.ZodType<TBody>
  },
  handler: RequestHandler<any, any, TBody, TQuery>,
): RequestHandler => {
  return (req, res, next) => {
    const { query, body } = req
    if (config.query) {
      try {
        config.query.parse(query)
      } catch (e) {
        return res.status(400).send((e as ZodError).message)
      }
    }
    if (config.body) {
      try {
        config.body.parse(body)
      } catch (e) {
        return res.status(400).send((e as ZodError).message)
      }
    }
    return handler(req as Parameters<typeof handler>[0], res, next)
  }
}
```

#### 装饰函数

[33.1-decorator-func.ts](./33.1-decorator-func.ts)

```TypeScript
function makeHandler(config: { prefix?: string }, handler: Handler): Handler {
  return (text) => {
    const finalText = config.prefix ? config.prefix + text : text
    return handler(finalText)
  }
}
```

### 🔥Reducer

基础:

1. [Builder模式](../04-Classes/README.md#️type-safe-map实战)
2. [回调函数参数数量可省略](../../01-TypeScript-Pro-Essentials/10-The-Weird-Parts-of-TypeScript/README.md#回调函数参数数量可省略)

[34-dynamic-reducer.test.ts](./34-dynamic-reducer.test.ts)

```typescript
/**
 * TPayloadContainer 中间累加，提供给reducer做可判别类型转换
 */
export class DynamicReducer<
  TState,
  TPayloadContainer extends Record<string, any> = {},
> {
  private handlers = {} as Record<
    string,
    (state: TState, payload: any) => TState
  >

  addHandler<
    const TType extends string,
    TPayLoad extends Record<string, any> = {},
  >(
    type: TType,
    handler: (state: TState, payload: TPayLoad) => TState,
  ): DynamicReducer<TState, TPayloadContainer & Record<TType, TPayLoad>> {
    this.handlers[type] = handler

    return this
  }

  reduce(
    state: TState,
    action: PayloadsToDiscriminatedUnion<TPayloadContainer>,
  ): TState {
    void action.type
    const handler = this.handlers[action.type]
    if (!handler) {
      return state
    }

    return handler(state, action)
  }
}
```

#### 扫盲reducer使用场景扫盲

reducer其实从设计模式的角度来说就是使用策略模式（addHandler）来进行优化`switch`冗长的结构表示

| **策略模式角色**      | **这题里的东西**                                            |
| --------------------- | ----------------------------------------------------------- |
| **Context（上下文）** | `DynamicReducer`本体                                        |
| **Strategy 接口**     | `(state, payload) => TState`这个 handler 签名               |
| **具体策略**          | `LOG_IN`handler、`LOG_OUT`handler、`UPDATE_USERNAME`handler |
| **策略注册表 / 分发** | `this.handlers`+`reduce`里`this.handlers[action.type]`      |
| **客户端选策略**      | `action.type`决定走哪个 handler                             |

**这个案例 = 策略模式（消灭 switch，handler 即策略）+ Builder Pattern（链式注册）+ TS 泛型累积（把策略注册表变成编译期判别联合）。** **真正难的、这课真正想教你的，是后面那层"动态注册的东西怎么用类型系统在编译期追明白"，那是 Java 给不了你的。**

---

普通 reducer 你写死一个大的 switch：

```typescript
function reducer(state, action) {
  switch (action.type) {
    case "LOG_IN": return {...}
    case "LOG_OUT": return {...}
    default: return state
  }
}
```

做成”插件式”：谁来都行，你自己注册你关心的 action 怎么处理，（reducer 框架）负责分发。

```typescript
const reducer = new DynamicReducer<State>()
  .addHandler("LOG_IN", (state, payload) => { ... })   // 注册：LOG_IN 来了这么处理
  .addHandler("LOG_OUT", (state, payload) => { ... })  // 注册：LOG_OUT 这么处理
```

1. addHandler = 往登记表里塞一个”action 类型 → 处理函数”的映射。链一次登记一个。
2. reduce = 来了个 action，查登记表，找到对应 handler，调它拿到新状态。

这就是个”可插拔的 action 分发器”。 谁想扩展，自己 `.addHandler` 挂一个，不用动核心代码。

### 自定义JSX Elements

> JSX 里每个标签能不能写、接受啥属性，全由 `JSX.IntrinsicElements` 这张表说了算

[38-challenge-custom-jsx-element.test.tsx](./38-challenge-custom-jsx-element.test.tsx)

[react-custom-jsx-elements.d.ts](./react-custom-jsx-elements.d.ts) 抽离出来`.d.ts`

```typescript
import type React from "react" // 扶正成 module + 引入 React 名字

// 模块增强
declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "custom-element": {
        children?: React.ReactNode
        wow: "pkemr" | "22°のBlue"
      }
      "pkmer-element": React.DetailedHTMLProps<
        React.DetailsHTMLAttributes<HTMLElement>,
        HTMLElement
      >
    }
  }
}
```

```
"react" 模块  ←──export =──  namespace React
    ↑                            └── namespace JSX
    │                                   └── interface IntrinsicElements
    │
declare module "react" {     ← 你凭「包名」进门
  namespace JSX {            ← 进门后，借 export = 的绳子摸到 JSX
    interface IntrinsicElements { ... }  ← 合并
  }
}
```

模块扩充(增强)与环境声明(会覆盖)

```
同一个 declare module "react" {...}，语义由文件身份决定：

【.ts，有 import】        【.d.ts，无 import/export】      【.d.ts，有 import/export】
文件是 module             文件是全局脚本(ambient)           文件是 module ← 你现在的解
        │                          │                              │
        ▼                          ▼                              ▼
  declare module "react"     declare module "react"        declare module "react"
  = 模块扩充 augmentation     = 环境模块声明 ambient decl     = 模块扩充 augmentation
        │                          │                              │
  打开真 react，合并进去 ✅    凭空造假 react，盖掉真的 ❄      打开真 react，合并进去 ✅
        │                          │                              │
  React 靠 import 有名 ✅      React 靠 UMD 全局(脚本里能喊)    React 靠 import 有名 ✅
        │                          │                              │
  custom-element 进表 ✅       原文件找不到合并目标→报错         custom-element 进表 ✅
```

#### props与attributes

`Attributes` 是 HTML 那头的词，`Props` 是 React 这头的词。

```TypeScript
"pkmer-element": React.DetailedHTMLProps<
        React.DetailsHTMLAttributes<HTMLElement>,
        HTMLElement
      >
div: React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLDivElement>,
        HTMLDivElement>;
```

比如自定义的React组件

```JSX
// 你自己的组件
function Avatar({ name, size, onClick }) {
  return (
    <div
      className={`avatar avatar-${size}`}
      data-user={name}
      onClick={onClick}
    >
      {name[0]}
    </div>
  )
}

// 用的时候
<Avatar name="Pkmer" size="large" onClick={() => alert("hi")} />
```

Props 层:

```JSX
name="Pkmer"
size="large"
onClick={() => alert("hi")}
```

浏览器最终收到的（Attributes 层）：

```JSX
<div class="avatar avatar-large" data-user="Pkmer">
  P
</div>
```

props 是你喂给组件的原料，attributes 是组件（或 React）最终吐给浏览器的成品。中间隔着一层“翻译”

> pkmer-element 这个标签，能接受所有标准 HTML 属性（class、id、style、onClick、data-_、aria-_……），外加 React 的 `ref/key/children` 这些。跟 `<div>` 能吃的属性一模一样。

## 目录

- [x] Merge Dynamic Objects with Global Objects
- [x] Narrowing with an Array
- [x] Create a Type-Safe Request Handler with Zod and Express
- [x] Building a Dynamic Reducer
- [x] Custom JSX Elements
