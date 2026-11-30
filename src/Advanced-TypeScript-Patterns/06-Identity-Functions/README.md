# Identity Functions

身份函数（Identity Function）

核心命题：`(x) => x` 这个函数，运行时啥也没干，但它能在类型层“锁住”字面量、控制推断行为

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

## 目录

- [x] Identity Functions as an Alternative to the `as const`
- [x] Add Constraints to an Identity Function
- [ ] Specifying Where Inference Should Not Happen
- [ ] Find the Generic Flow of an Identity Function
- [ ] Reverse Mapped Types
