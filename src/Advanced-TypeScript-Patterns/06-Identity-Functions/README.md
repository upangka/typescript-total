# Identity Functions

身份函数（Identity Function）

## 核心

### co

[27-const-annotations.test.ts](./27-const-annotations.test.ts)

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

## 目录

- [x] Identity Functions as an Alternative to the `as const`
- [ ] Add Constraints to an Identity Function
- [ ] Specifying Where Inference Should Not Happen
- [ ] Find the Generic Flow of an Identity Function
- [ ] Reverse Mapped Types
