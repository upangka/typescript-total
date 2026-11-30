# Classes

[01-TypeScript-Pro-Essentials/06-Typescript-Classes](../../01-TypeScript-Pro-Essentials/06-Typescript-Classes/README.md)

## 核心

### Class基础

[17.8-classes-as-types-and-value](./17.8-classes-as-types-and-value.test.ts)

`public code: number` 这个参数属性（parameter property）是颗糖——它同时干了三件事：声明构造参数、声明实例字段 code、赋值 `this.code = code`

```
class CustomError extends Error {
  constructor(message: string, public code: number) { ... }
  //                           ↑ 参数属性：自动变成实例的 code: number
}
```

```typescript
class CustomError extends Error {
  constructor(
    message: string,
    public code: number,
  ) {
    super(message)
    this.name = "CustomError"
  }
}
```

#### 类型谓词与Class

[18-type-predicates-and-classes](./18-type-predicates-and-classes.test.ts)

`this is ThisClass & { 某个属性收窄 }` 是社区里约定俗成的写法——凡是要用 this 谓词去"把某个可选属性断言成必选"，就得把整类交叉进去，不能只写那个属性片段。

```TypeScript
class Form<TValues> {
  error?: string

  constructor(
    public values: TValues,
    private validate: (values: TValues) => string | void,
  ) {}

  isInvalid(): this is Form<TValues> & { error: string } {
    const result = this.validate(this.values)

    if (typeof result === "string") {
      this.error = result
      return true
    }

    this.error = undefined
    return false
  }
}
```

#### 断言函数与Class

[18.2-assertion-functions-and-classes](./18.2-assertion-functions-and-classes.test.ts)

```TypeScript
class SDK {
  loggedInUser?: User

  constructor(loggedInUser?: User) {
    this.loggedInUser = loggedInUser
  }

  assertIsLoggedIn(): asserts this is SDK & { loggedInUser: User } {
    if (!this.loggedInUser) {
      throw new Error("Not logged in")
    }
  }

  createPost(title: string, body: string) {
    this.assertIsLoggedIn()
    // 类型已经收窄
    void this.loggedInUser
  }
}
```

### Builder Pattern

[19.3-builder-pattern-intro](./19.3-builder-pattern-intro.test.ts) 和Java的Builder模式没有什么区别，主要是类型的声明(可变元组类型的处理)

`push`每次调用都返回“自己 + 更多类型信息”。

```typescript
// 默认类型为[]
class BuilderTuple<TList extends unknown[] = []> {
  list: TList
  constructor() {
    this.list = [] as any
  }

  push<TNum extends number>(num: TNum) {
    this.list.push(num)
    return this as unknown as BuilderTuple<[...TList, TNum]>
  }
}

//  类型：BuilderTuple<[]>
const builderBeforePush = new BuilderTuple()
// 类型: BuilderTuple<[1, 2, 3]>
const builderAfterPush = builderBeforePush.push(1).push(2).push(3)
```

#### 👍可变元组类型

[variadic-tuple-types](./variadic-tuple-types.ts)

「`Variadic Tuple Types（可变元组类型）`」。以前见过的展开运算符 `...` 只在**值**的位置能写（展开数组），而 TS 把这个运算符 **也搬进了类型位置** ——于是能在「类型」里做「展开、拼接元组」这件事。

```TypeScript
// 空元组类型
type A = []
type B = [1, 2]
type C = [...A, ...B, number]
type D = [...C, string, true, boolean, "Pkmer"]
// 最终type D = [1, 2, number, string, true, boolean, "Pkmer"]

// TNum extends number 进行了收窄
function f<TNum extends number>(n: TNum) {
  return [1, 2, n] as [...B, TNum]
}

// 📌result的此时的类型是: [1, 2, 3]
const result = f(3)


// 没有收窄
function f2<TNum>(n: TNum) {
  return [1, 2, n] as [...B, TNum]
}

// 📌result的此时的类型是: [1, 2, number]
const result2 = f2(3)
```

#### ✅️Type Safe Map实战

[20-type-safe-map.test.ts](./20-type-safe-map.test.ts)

```TypeScript
class TypeSafeStringMap<TMap extends Record<string, string> = {}> {
  private map: TMap
  constructor() {
    this.map = {} as TMap
  }

  get(key: keyof TMap): string {
    return this.map[key]
  }

  set<K extends string>(
    key: K,
    value: string,
  ): TypeSafeStringMap<TMap & Record<K, string>> {
    ;(this.map[key] as any) = value
    // this.map[key] = value

    // return this as TypeSafeStringMap<TMap & Record<K, string>>
    return this
  }
}

/*
此时的类型,Build 模式不断返回更多的类型信息
const map: TypeSafeStringMap<Record<"city", string> & Record<"program", string> & Record<"name", string>>
*/
const map = new TypeSafeStringMap()
  .set("city", "深圳")
  .set("program", "typescript")
  .set("name", "Pkmer")
```

##### 提供默认的类型`{}`

需要提供默认类型，不然`get(keyof TMap)`会失效(`{}相当于是累加器`) [Reducer](../07-Challenges/README.md#reducer)，退化为string,而不是具体的key

```typescript
class TypeSafeStringMap<TMap extends Record<string, string> = {}>
```

[`{}` 01-TypeScript-Pro-Essentials/10-The-Weird-Parts-of-TypeScript](../../01-TypeScript-Pro-Essentials/10-The-Weird-Parts-of-TypeScript/README.md)

[union-conbine.ts](./union-conbine.ts)

```typescript
// Ex1 类型为 string
type Ex1 = "Pkmer" | string
// Ex2 类型为 string
type Ex2 = keyof Record<"name", string> | keyof Record<string, string>
// Ex3 类型为 never
type Ex3 = keyof {}
// Ex4 类型为 "name" | "amount"
type Ex4 = keyof {} | keyof { name: string } | keyof { amount: number }
```

##### 泛型“写入”天生不安全

这两行的区别

```typescript
;(this.map[key] as any) = value
this.map[key] = value // 会报错
```

```
Type 'string' is not assignable to type 'TMap[K]'.              ← 结论：string 塞不进 TMap[K]
  'string' is assignable to the constraint of type 'TMap[K]',   ← 承认：string 满足 TMap[K] 的“约束”
  but 'TMap[K]' could be instantiated with a different subtype  ← 但：TMap[K] 可能是约束的某个更窄子类型
  of constraint 'string'.
```

string 确实满足 `TMap[K]` 的约束（extends string），但 `TMap[K]` 具体内容是什么，函数体里不知道——调用方完全可能把它实例化成 string 的某个更窄子类型（比如字面量类型 "深圳"），那时候塞一个任意 string 就不安全了。

```typescript
// 调用方显式指定 TMap，把 city 的值类型钉死成字面量 "深圳"
const m = new TypeSafeStringMap<{ city: "深圳" }>()
m.set("city", "北京") // ← value 是 string "北京"
```

#### 🔥模拟中间件模型

模拟一个类型安全的中间件链，让 TS 精确追踪"数据每过一个中间件变成了什么形状"——第一步吃 `Request` 吐 `A`，第二步吃 `A` 吐 `B`，第三步吃 `B` 吐 `C`，`run` 最终返回 `C`

> **Express/Koa/tRPC 的中间件模型** ：
> 一个 `req` 对象，每过一个中间件就被 **加点东西** （先加 `userId`，再加 `user`），最后 `run()` 拿到一个"被加料加满"的对象。

[22-dynamic-middleware.test.ts](./22-dynamic-middleware.test.ts)

> 数据管道,只是在ts编译层面做变化，并不是在运行时创建了不同类型的对象

```typescript
export class DynamicMiddleware<TInput, TOutput> {
  private middleware: Middleware<any, any>[] = []

  constructor(firstMiddleware: Middleware<TInput, TOutput>) {
    this.middleware.push(firstMiddleware)
  }

  // ✅️关键
  use<TNewOuput>(middleware: Middleware<TOutput, TNewOuput>) {
    this.middleware.push(middleware)

    return this as unknown as DynamicMiddleware<TInput, TNewOuput>
  }

  async run(input: TInput): Promise<TOutput> {
    let result: TOutput = input as any

    for (const middleware of this.middleware) {
      result = await middleware(result)
    }

    return result
  }
}
```

```
入口 TInput = Request
  → use1: (req: Request) => Request & { userId }
  → use2: (req: Request & { userId }) => Request & { userId }        ← 能点 req.userId 全靠它
  → use3: (req: DynamicMiddleware 上一步 TOutput) => ... & { user }
  → run 返回 TOutput = Request & { userId } & { user }              ← result.user.id 能点
```

##### type接力的简单案例

[22-dynamic-middleware.playground.test.ts](./22-dynamic-middleware.playground.test.ts)

```
① 入口固定：  TInput 永远是 string，从头到尾不变（接力的"起点"钉死）
  ② 出口推进：  TOutput 每链一棒就前进一步  number → {id;tag} → {id;firstName;lastName}
  ③ 棒棒相传：  第 N 棒的 input 类型 ≡ 第 N-1 棒的 TOutput
                ────────────────────────────────────────────────
                d1 吐 number  ──▶ d2 吃 number
                d2 吐 {id;tag} ──▶ d3 吃 {id;tag}
                d3 吐 {id;firstName;lastName} ──▶ run 返回它
```

```
TInput 固定 = string（入口不变）
                          ┌───────────────────────────────────────────┐
                          │                                           │
   new DynamicMiddleware  │  .use(...)                 │ .use(...)    │  .run("20261128")
   ((strNum: string) =>   │  ((input) => {             │ (async(input)│
     parseInt(strNum))    │    return {id, tag} })     │  => {...})   │
                          │                            │              │
                          ▼                            ▼              ▼
        ┌─────────────┐        ┌─────────────────┐        ┌──────────────────────┐
        │ d1          │        │ d2              │        │ d3                   │
        │ <string,    │──use──▶│ <string,        │─use──▶ │ <string,             │
        │  number>    │        │  {id:number;    │        │  {id:string;         │
        │             │        │   tag:string}>  │        │   firstName:string;  │
        └─────────────┘        └─────────────────┘        │   lastName:string}>  │
              ▲                       ▲                     └──────────────────────┘
              │                       │                              │
         input: string          input: number                 input: {id:number;  │
         (TInput=string)        (= 上一步 TOutput)             tag:string}          │
                                                              (= 上一步 TOutput)    │
                                                                                   │
                                                        run 返回 Promise<TOutput> ─┘
                                                        = Promise<{id; firstName; lastName}>
```

```TypeScript
// d1: DynamicMiddleware<string, number>
const d1 = new DynamicMiddleware((strNum: string) => parseInt(strNum))

/*
d2: DynamicMiddleware<string, {
    id: number;
    tag: string;
}>
*/
const d2 = d1.use((input) => {
  // input现在number类型
  return {
    id: input,
    tag: "typescript",
  }
})

/*
d3: DynamicMiddleware<string, {
    id: string;
    firstName: string;
    lastName: string;
}>
*/
const d3 = d2.use(async (input) => {
  // 现在input类型为 {id: number,tag: string}
  return await fetchUser(`${input.id}`)
})

/*
 result: Promise<{
    id: string;
    name: string;
    slogon: string;
}>
 */
const result = d3.run("20261128")
```

#### 小结

1. BuilderTuple 累加的是元组
2. TypeSafeStringMap 累加的是对象 key
3. 累加: 管道里流动的数据类型本身

### zod: class作为类型

Zod 选择 class 继承（subclassing）而不是交叉类型和接口继承：

> "using subclasses can make generics look nice in intellisense."
> 用子类，能让泛型在**编辑器智能提示**里显示得好看

|                             | **`type A = B & C`（交叉）** | **`interface A extends B`** | _`class A extends B`_ |
| --------------------------- | ---------------------------- | --------------------------- | --------------------- |
| 描述形状                    | ✅                           | ✅                          | ✅                    |
| 运行时实体（能 new/有原型） | ❌                           | ❌                          | ✅                    |
| `instanceof`可用            | ❌                           | ❌                          | ✅                    |
| IntelliSense 干净度         | 差（摊开泛型）               | 尚可                        | **最好（显示类名）**  |
| 多态`this`返回子类          | ❌                           | ❌（不干净）                | ✅                    |
| Zod 为什么选它              | 反面教材                     | 不行（没运行时）            | **✅ 正解**           |

**用 `class extends` 而非 `interface extends`，是因为 Zod 需要 interface 给不了的四样东西** ：

1. 运行时真能 `new`、方法有原型（interface 编译即消失）；
2. 能 `instanceof`；
3. 编辑器提示显示干净类名；
4. 多态 `this` 让 `.min()` 返回子类、链式不断。interface 只能描述形状，class 既描述形状**又是运行时实体**

[22.5-subclassing-in-zod.test.ts](./22.5-subclassing-in-zod.test.ts)

![](./images/zod-class.png)

```TypeScript
// ********************<START>class extends</START>***************************
class ZodType<T, ZodDef> {
  parse!: (input: unknown) => T
}

class ZodString extends ZodType<string, {}> {
  // ← extends 代替 &
  min!: () => any
  max!: () => any
}
// *********************<END>class extends</END>******************************

// ********************<START>A & B</START>***********************************
type ZodString = {
  min: () => any
  max: () => any
} & ZodType<string, {}>

type ZodType<T, ZodDef> = {
  parse: (input: unknown) => T
}
// *********************<END>A & B</END>******************************************

// ********************<START>interface extends</START>***************************
interface ZodType<T, ZodDef> {
  parse: (input: unknown) => T
}

interface ZodString extends ZodType<string, {}> {
  // ← extends 代替 &
  min: () => any
  max: () => any
}
// *********************<END>interface extends</END>******************************
```

## 目录

- [x] Classes as Types and Values
- [x] Dive into Classes with Type Predicates
- [x] Assertion Functions and Classes
- [x] **Class Implementation Following the Builder Pattern**
- [x] TRPC's Creator on the Builder Pattern
- [x] Create a Type Safe Map with the Builder Pattern
- [x] Debugging the Builder Pattern
- [x] Building Chainable Middleware with the Builder Pattern
- [x] Subclassing in Zod

| **小节**                                                  | **解决什么**                                       | **跟前面的连接** |
| --------------------------------------------------------- | -------------------------------------------------- | ---------------- |
| **1. Classes as Types and Values**                        | class 同时是"类型"和"值"——这个双重身份是整章的命门 | 全新地基         |
| **2. Dive into Classes with Type Predicates**             | 用谓词判断`x instanceof Foo`收窄                   | 接上章`is`       |
| **3. Assertion Functions and Classes**                    | 断言版：不是就抛错                                 | 接上章`asserts`  |
| **4. Class Implementation Following the Builder Pattern** | class 方法返回`this`，实现链式调用`.a().b().c()`   | Builder 起点     |
| **5. TRPC's Creator on the Builder Pattern**              | 看 tRPC 作者怎么用 Builder，为什么它比配置对象香   | 工业级案例       |
| **6. Create a Type Safe Map with the Builder Pattern**    | 用 Builder 造一个类型安全的 Map                    | 实战             |
| **7. Debugging the Builder Pattern**                      | Builder 类型推导出错怎么调                         | 排错             |
| **8. Building Chainable Middleware**                      | 链式中间件（`.use().use().use()`类型层层累加）     | Builder 进阶     |
| **9. Subclassing in Zod**                                 | Zod 为什么用 class 继承，子类怎么扩类型            | 源码级收官       |
