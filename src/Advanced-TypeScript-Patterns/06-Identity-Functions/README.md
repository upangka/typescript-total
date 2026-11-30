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

## 目录

- [x] Identity Functions as an Alternative to the `as const`
- [x] Add Constraints to an Identity Function
- [x] Specifying Where Inference Should Not Happen
- [ ] Find the Generic Flow of an Identity Function
- [ ] Reverse Mapped Types
