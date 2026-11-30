# The Weird Parts of TypeScript

> TypeScript 的怪异部分：反直觉的、容易被误解的、或者是底层运行机制比较特殊的语言特性

## 核心

### `{}`类型

`{}` 作为类型，语义不是「一个没有属性的空对象」，而是「任何可以被当成对象来用的值」——说人话：任何非 null、非 undefined 的值。

[150-empty-object-type.test.ts](./150-empty-object-type.test.ts)

```typescript
const acceptAnythingExceptNullOrUndefined = (input: {}) => {}
```

![](./images/any-type.png)

#### 只接受`{}`对象

> 一句话需求：一个「除了光秃秃的 {}，啥都不收」的类型

[151-truly-empty-object.test.ts](./151-truly-empty-object.test.ts)

```typescript
const acceptOnlyEmptyObject = (input: Record<PropertyKey, never>) => {}
```

### 多余属性

> TypeScript 对「直接写在目标位置的对象字面量」会多查一道——多出来的属性揪出来报错；但如果这个对象先存进了变量再传，这道多查就跳过，只按普通的`结构够不够用`判断。(**新鲜度**)

TypeScript的Assignability模型

[152-excess-properties-warnings.test.ts](./152-excess-properties-warnings.test.ts)

#### Function

「多余」是相对「目标类型」而言的——目标类型都不存在，何来「多余」？ 所以 age 安安稳稳待着，不报错。

[153-excess-properties-warnings-in-functions.test.ts](./153-excess-properties-warnings-in-functions.test.ts)

```typescript
// 没有目标类型
const usersWithIds: User[] = users.map((user, index) => ({
  ...user,
  id: index,
  // 允许，不报错
  age: 30,
}))

// 有目标类型，报错
const usersWithIds: User[] = users.map((user, index): User => ({
  ...user,
  id: index,
  // 报错
  age: 30,
}))
```

### `Object.keys` and `Object.entries`

TS只保证返回 string，不保证刚好是那几个键。 因为运行时的键集合，静态类型管不住。同理`Object.enteries`[154-object-keys-and-object-entries.test.ts](./154-object-keys-and-object-entries.test.ts)

TS是静态的管不住运行时

```typescript
interface User {
  id: number
  name: string
}
const big = { id: 1, name: "A", extra: true }
const u: User = big // 合法：多属性赋给少属性
Object.keys(u) // 运行时返回 ["id", "name", "extra"]
```

#### iterator

[154.6-iterating-over-objects.test.ts](./154.6-iterating-over-objects.test.ts)

```typescript
// 添加as断言
function printUser(user: User) {
  Object.keys(user).forEach((key) => {
    console.log(user[key as keyof User])
  })
}

// 更加通用的写法
function printObj(obj: Record<string, any>) {
  Object.keys(obj).forEach((key) => console.log(obj[key]))
}

const printUser = printObj
```

### 演化式 any(`evolving any`)

> 一个 let 变量，既没有类型注解、也没有初始值 → 它先拿到一个「隐式 any」，但 TS 会盯着后面的赋值，每赋值一次，就把它的类型更新成「当前赋的值的类型」。

[154.8-evolving-any.test.ts](./154.8-evolving-any.test.ts)

#### array

数组是 `push` 一次、类型就「累加」一次，越推越宽、合成联合。

[154.9-evolving-any-arrays.test.ts](./154.9-evolving-any-arrays.test.ts)

### 🔥回调函数参数数量可省略

function parameter comparisons

> 核心规则：传入的回调，参数可以「比要求的少」

[./155-function-parameter-comparisons.test.ts](./155-function-parameter-comparisons.test.ts)

TS 一条铁律： **函数参数的个数，少的能冒充多的。** 学名叫「回调函数参数数量可省略」，本质是可赋值性里对函数的一项放宽

判断两个函数能不能赋值，TS 不看名字、看 **参数类型和返回值** 。但参数**个数**上有一条特殊豁免

[reducer](../../Advanced-TypeScript-Patterns/07-Challenges/README.md#reducer)

```TypeScript

// 定义了多个参数
type CallbackType = (
  event: Event,
  x: number,
  y: number,
  screenId: number,
) => void

const listenToEvent = (callback: CallbackType) => {}

// 以下在ts中都允许
listenToEvent(() => {})
listenToEvent((event) => {})
listenToEvent((event, x, y) => {})

listenToEvent((event, x, y, screenId) => {})
```

#### 函数联合调用

核心规则:调用「函数的联合」时,**参数取交集**

[156-unions-of-functions-with-object-params.test.ts](./156-unions-of-functions-with-object-params.test.ts)

#### correlated union(关联联合)

> 从上面可以知道：调用一个「函数类型的联合」时,实参必须同时满足联合里每个签名,即参数类型取交集。而`string & number & boolean`得到的类型是`never`

[157-unions-of-functions.test.ts](./157-unions-of-functions.test.ts)

never 能赋给任何类型，任何类型也能 as 成 never

「编译器你别管了，我担保这个 `input` 塞进这个 `formatter` 一定安全——你本来就推不出这层关联，我替你按死。」

```TypeScript
formatter(input as never)
```

#### 入参一样返回值不同

[158-unions-of-function-return-types.test.ts](./158-unions-of-function-return-types.test.ts)

### 处理函数抛出的异常

方式一[158.5-annotating-errors-a-function-throws.test.ts](./158.5-annotating-errors-a-function-throws.test.ts)： 手动收窄 + 断言/守卫

```typescript
try {
  const user = getUserFromLocalStorage("user-1")
} catch (e) {
  if (e instanceof SyntaxError) {
    void e // ✅ 收窄成 SyntaxError
  } else if (e instanceof DOMException) {
    void e // ✅ 收窄成 DOMException
  } else {
    // 既不是 SyntaxError 也不是 DOMException —— 兜底
    throw e // 重新抛出未知错误
  }
}
```

方式2[158.52-annotating-errors-a-function-throws.test.ts](./158.52-annotating-errors-a-function-throws.test.ts)，采用Go语言的风格，别抛，返回「结果对象」（最推荐）

```TypeScript
type PossibleErrors = SyntaxError | DOMException

type Result<T> =
  | {
      ok: true
      data: T
    }
  | {
      ok: false
      error: PossibleErrors
    }

// 这里的返回声明了返回类型
const getUserFromLocalStorage = (id: string): Result<unknown> => {
  try {
    const user = localStorage.getItem(id)
    if (!user) return { ok: false, error: new DOMException("Not found") }
    return { ok: true, data: JSON.parse(user) } // 若 parse 抛，下面 catch 兜住
  } catch (e) {
    if (e instanceof SyntaxError) return { ok: false, error: e }
    throw e // 非预期错误照抛
  }
}
```

## 目录

- [x] Accept Anything Except Null or Undefined
- [x] Typing a Truly Empty Object
- [x] Excess Property Warnings in TypeScript
- [x] Excess Properties in Functions
- [x] Object.keys and Object.entries in TypeScript
- [x] Iterating Over Object Keys in TypeScript
- [x] Evolving Types using the `any` type
- [x] The Evolving `any` and Arrays
- [x] Function Parameter Comparisons in TypeScript
- [x] Typing Functions with Object Params
- [x] Properly Typing an Object of Functions
- [x] Unions of Function Return Types
- [x] Annotating the Errors Thrown by a Function
