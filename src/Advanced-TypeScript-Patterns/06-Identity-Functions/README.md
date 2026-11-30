# Identity Functions

身份函数（Identity Function）

核心命题：`(x) => x` 这个函数，运行时啥也没干，但它能在类型层“锁住”字面量、控制推断行为

下面的案例用于控制: `initial` 负责"必须从已定义的状态里选" [延迟推断](#延迟推断)

```TypeScript
const makeFiniteStateMachine = <TState extends string>(
  config: FSMConfig<TState>,
) => config

const config = makeFiniteStateMachine({
  initial: "a", // 只能从 states中选择
  states: {
    a: {
      onEntry: () => {
        console.log("a")
      },
    },
    b: {},
  },
})
```

## 核心

### const 类型参数（const type parameter）

[27-const-annotations.test.ts](./27-const-annotations.test.ts)

> 身份函数也好、`as const` 也好，都只能在“**类型第一次被推断**”的那个瞬间起作用。中间任何一个赋值/声明语句都会先把类型钉死，后面再包一层都白搭。

```typescript
export const asConst = <const T>(t: T) => t
// 注意用法，直接传递值，而不是fruits_arr = [{name...price...} {...}] 传递进去
const fruits = asConst([
  {
    name: "apple",
    price: 1,
  },
  {
    name: "banana",
    price: 2,
  },
])
```

### 限制入参形状

[28-constraints-with-const-annotations.test.ts](./28-constraints-with-const-annotations.test.ts)

当身份函数同时需要“锁字面量 + 限制入参形状”，签名固定写成 `<const T extends readonly 目标形状[]>`

```TypeScript
export const narrowFruits = <
  const TFruits extends ReadonlyArray<{
    name: string
    price: number
  }>,
>(
  t: TFruits,
) => t
```

### 延迟推断

[29-finite-state-machine.test.ts](./29-finite-state-machine.test.ts)

把 `initial` 包成 `NoInfer<TState>` 后：

- **`states` 是唯一推断源** → `TState` 只从 `states` 的键推出 `"a" | "b"`。
- **`initial` 不再参与推断** ，退化成纯**检查点** → 它必须满足已经定型的 `TState`。

一句话：`states` 负责"定义有哪些状态"，`initial` 负责"必须从已定义的状态里选"。`NoInfer` 保证这两个职责不打架——让 `initial` 只当裁判，不当选手。

```TypeScript
type NoInfer<T> = [T][T extends any ? 0 : never]

interface FSMConfig<TState extends string> {
  initial: NoInfer<TState>
  states: Record<
    TState,
    {
      onEntry?: () => void
    }
  >
}

export const makeFiniteStateMachine = <TState extends string>(
  config: FSMConfig<TState>,
) => config

const config = makeFiniteStateMachine({
  initial: "a", // 只能从 states中选择
  states: {
    a: {
      onEntry: () => {
        console.log("a")
      },
    },
    b: {},
  },
})
```

#### NoInfer的工作原理

```TypeScript
type NoInfer<T> = [T][T extends any ? 0 : never];
```

1. `[T]` → 把 `T` 塞进一个元组；
2. `[T extends any ? 0 : never]` → 索引位置。`T extends any` 对任何 T 都为真，所以结果是 0；但关键在于：把 T 放进"条件类型的索引"位置，会推迟（defer）它的推断——TS 不会用这个位置来推断 T，只会在 T 已经从别处推断出来后再拿来做检查。

### 🔥泛型流

[30-no-generics-on-objects.test.ts](./30-no-generics-on-objects.test.ts)

**当一个对象里「A 字段的值」要约束「B 字段的键」，对象本身做不到，必须升级成身份函数——用泛型从 A 推断出联合（`TArr[number]`），再用 `Record<联合, ...>` 约束 B。** 追泛型流向就三步：**入参推断 → `[number]` 提取联合 → `Record` 下游约束**

|                 | **写法A**                                                | **写法B**                                        |
| --------------- | -------------------------------------------------------- | ------------------------------------------------ |
| 泛型抓的是      | **整个数组** ：`TRoutes extends Array<string>`           | **单个元素** ：`TRoute extends string`           |
| 推断结果        | `TRoutes = readonly ["/", "/about", "/contact"]`（元组） | `TRoute = "/" \| "/about" \| "/contact"`（联合） |
| 怎么拿到联合    | `TRoutes[number]` **索引**拍平成联合                     | 本身就是联合，无需索引                           |
| 映射类型        | `[K in TRoutes[number]]`                                 | `[K in TRoute]`                                  |
| 需不需要`const` | **需要** （否则元组变`string[]`）                        | 通常不需要                                       |

> 写法A

```TypeScript
interface Config<TRoutes extends Array<string>> {
  routes: TRoutes
  fetchers: {
    [K in TRoutes[number]]?: () => any
  }
}

function makeConfigObj<const TRoutes extends string[]>(
  config: Config<TRoutes>,
) {
  return config
}

export const configObj = makeConfigObj({
  routes: ["/", "/about", "/contact"],
  fetchers: {
    "/about": () => {},
  },
})
```

> 写法B

```typescript
interface ConfigObj<TRoute extends string> {
  routes: TRoute[]
  fetchers: {
    [K in TRoute]?: () => any
  }
}

const makeConfigObj = <TRoute extends string>(config: ConfigObj<TRoute>) =>
  config

export const configObj = makeConfigObj({
  routes: ["/", "/about", "/contact"],
  fetchers: {
    "/about": () => {},
  },
})
```

`routes` 是 `TRoute[]`（一个 `TRoute` 的数组）。TS 拿 `["/", "/about", "/contact"] 去匹配 TRoute[]`，会把每个元素推断成字面量类型，于是：

```TypeScript
TRoute = "/" | "/about" | "/contact"   // ← 三个字面量组成的联合！
```

#### ✅️`T[]`是数组类型不是元组

下面这个例子，能够更好理解`T`与`T[]`的关系：

> TS 要找一个 T，让 `["/", "/about", "/contact"]` 能塞进 `T[]`

```TypeScript
const pickFunc = <T extends string>(arr: T[]): T => arr[0]

// TS 要找一个 T，让 ["/", "/about", "/contact"] 能塞进 T[]
const r = pickFunc(["/", "/about", "/contact"])

// type rType = "/" | "/about" | "/contact"
type rType = typeof r
```

#### 😊小结对比

|            | 泛型流                            | 延迟推断                              |
| ---------- | --------------------------------- | ------------------------------------- |
| 推断源数量 | **一个** （routes）               | **两个** （initial + states）在打架   |
| 你要做的事 | 把唯一的源**接**到下游            | 把多余的那个源**踢**出去              |
| 工具       | 泛型落对位置 +`const`锁源头       | `NoInfer<>`掐掉错误来源               |
| 泛型流向   | 源 → 泛型 → 下游（**单向导流** ） | 只允许 states → 泛型（**堵另一条** ） |
| 治的病     | 泛型流不起来 / 字面量被拓宽       | 多个来源互相污染联合                  |

### 🔥`Reverse Mapped Types`（反向映射类型）

Reverse Mapped Types（反向映射类型）：要从键反推到值的参数类型

[30.5-reverse-mapped-types.test.ts](./30.5-reverse-mapped-types.test.ts)

```typescript
export function makeEventHandlers<TObj>(
  obj: TObj & {
    [K in keyof TObj]: (arg: K) => unknown
  },
) {
  return obj
}
```

#### 详细流程分析

普通映射类型：给一个已知联合，生成对象。[mapped-types](../../01-TypeScript-Pro-Essentials/14-Designing-Your-Types/README.md#mapped-types)

```typescript
type Handlers = { [K in "click" | "focus"]: (arg: K) => void }
// → { click: (arg: "click") => void; focus: (arg: "focus") => void }
//   联合 → 对象。方向：类型 → 类型。
```

`Reverse Mapped Types`：反过来——你手上是一个对象字面量值（`{ click: fn, focus: fn, change: fn }`），你要让 TS 从对象的键出发，把每个键塞回对应属性的函数参数类型里。方向是 值 → 键 → 值的内部（参数）。

```typescript
export function makeEventHandlers<TObj>(
  obj: TObj & { [K in keyof TObj]: (arg: K) => unknown },
) {
  return obj
}
```

1. **第一步**：裸 TObj 接住整个实参对象的形状。

TS 看到 `obj: TObj & ...`，先在交叉里找“能直接推断的裸位”——TObj 就是。于是它拿实参整个拍进 TObj：

```typescript
TObj = {
  click:  (name: "click")  => {};
  focus:  (name: "focus")  => boolean;
  change: (name: "change") => string;
}
```

这一步同时完成了两件事：识别出键 { click, focus, change }，并把每个函数的返回类型原样留住了

2. **第二步**：映射类型“反向”用键生成新的属性形状。

TObj 一旦定型，`keyof TObj` 就有值 = `"click" | "focus" | "change"`。映射类型遍历它：

```typescript
{ [K in keyof TObj]: (arg: K) => unknown }
// →
{
  click:  (arg: "click")  => unknown;
  focus:  (arg: "focus")  => unknown;
  change: (arg: "change") => unknown;
}
```

关键就在 `(arg: K)：K` 是键，它被放进了参数的位。这就是“反向”——键名流向了函数参数。

3. **第三步**：交叉把两者叠成“每个属性要同时满足两种形状”，触发上下文推断回灌到回调。

传进来的 `(name) => {...}` 没标类型，TS 需要给它上下文类型。它去匹配形参 `TObj & {映射}` 里对应属性：

- `click` 属性要求同时是 `(name: "click") => {}` **和** `(arg: "click") => unknown` → 参数位两边一致 = `"click"` → `name` 被上下文推断为 `"click"` ✅
- `focus` 同理 → `name: "focus"` ✅
- `change` 同理 → `name: "change"` ✅

**`name` 的类型不是你自己写的，是“键名”通过映射类型流进来的。** 这就是 Reverse Mapped Types 的全部。

#### ascii泛型"贯通"图

```typescript
实参（值世界）
        ┌───────────────────────────────────────────┐
        │ {                                          │
        │   click:  (name) => { ...; return {} },    │
        │   focus:  (name) => { ...; return true },  │
        │   change: (name) => { ...; return "Nice"}  │
        │ }                                          │
        └───────────────────────────────────────────┘
                            │
                            │  ① 裸 TObj 接住（含返回类型）
                            ▼
        ┌───────────────────────────────────────────┐
        │ TObj = {                                  │
        │   click:  (name: "click")  => {},         │
        │   focus:  (name: "focus")  => boolean,    │
        │   change: (name: "change") => string      │
        │ }                                         │
        └───────────────────────────────────────────┘
                            │
                 keyof TObj │ = "click"|"focus"|"change"
                            │
              ┌─────────────┴─────────────┐
              │  ② 映射类型：键 → 参数位    │
              ▼                           │
   ┌──────────────────────────────────────────────┐
   │ { [K in keyof TObj]: (arg: K) => unknown }   │
   │  展开 ↓                                       │
   │ {                                            │
   │   click:  (arg: "click")  => unknown,        │
   │   focus:  (arg: "focus")  => unknown,        │
   │   change: (arg: "change") => unknown         │
   │ }                                            │
   └──────────────────────────────────────────────┘
              │
              │ ③ 交叉：TObj & { 映射 }
              │    每个属性 = 两块叠加
              ▼
   ┌──────────────────────────────────────────────┐
   │ click:  ((name:"click")=>{})      &          │
   │         ((arg:"click")=>unknown)             │
   │ focus:  ((name:"focus")=>boolean) &          │
   │         ((arg:"focus")=>unknown)             │
   │ change: ((name:"change")=>string) &          │
   │         ((arg:"change")=>unknown)            │
   └──────────────────────────────────────────────┘
              │
              │ ④ 上下文推断：参数位对齐 → 回灌到回调
              ▼
   ┌──────────────────────────────────────────────┐
   │ click 回调里  name: "click"    ✅             │
   │ focus 回调里  name: "focus"   ✅             │
   │ change 回调里 name: "change"  ✅             │
   │ 返回类型仍由裸 TObj 那块保留（{} / boolean…）│
   └──────────────────────────────────────────────┘
```

字面量 → 裸 TObj 捕获形状 → keyof 抽出键联合 → 映射类型把键塞进参数位 → 交叉合并 → 上下文推断把字面量回灌到每个回调的 name 上。整条链一头进“对象字面量”，一头出“每个参数都被钉成对应键的字面量”——这就是“Reverse”。

## 目录

- [x] Identity Functions as an Alternative to the `as const`
- [x] Add Constraints to an Identity Function
- [x] Specifying Where Inference Should Not Happen
- [x] Find the Generic Flow of an Identity Function
- [x] Reverse Mapped Types
