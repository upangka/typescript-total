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

## 目录

- [x] Identity Functions as an Alternative to the `as const`
- [x] Add Constraints to an Identity Function
- [x] Specifying Where Inference Should Not Happen
- [x] Find the Generic Flow of an Identity Function
- [ ] Reverse Mapped Types
