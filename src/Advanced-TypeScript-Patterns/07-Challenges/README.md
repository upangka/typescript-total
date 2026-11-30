# Challenges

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

### 类型和运行时安全

[zod类型推断](../05-External-Libraries/README.md#zod类型推断)

## 目录

- [X] Merge Dynamic Objects with Global Objects
- [X] Narrowing with an Array
- [ ] Create a Type-Safe Request Handler with Zod and Express
- [ ] Building a Dynamic Reducer
- [ ] Custom JSX Elements
