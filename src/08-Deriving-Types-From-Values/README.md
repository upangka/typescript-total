# Deriving Types From Values

## 重点

> 基于单一事实来源（Single Soures of Truth），派生(derive)出其他类型

## 核心

### `keyof`

如流水一样将key提取出来

[125-keyof.test.ts](./125-keyof.test.ts)

```TypeScript
interface FormValues {
  name: string
  email: string
  password: string
}

type InputsType = Record<
  keyof FormValues,  // 如流水一样key提取出来
  {
    initialValue: string
    label: string
  }
>
```

### `typeof`

`typeof` 不是 JS 的 `typeof`（那个返回 "object" 等类型的字符串），是 TS 的`类型查询` [126-typeof-keyword.test.ts](./126-typeof-keyword.test.ts)

1. `typeof` work on value
2. `keyof` work on type

```typescript
type Configurations = typeof configurations
type Environment = keyof Configurations
```

### Class作为类型

类名本身就是类型（TS 里 class 声明同时产生“值”和“类型”两个身份） [129-classes-cross-value-and-type-world.test.ts](./129-classes-cross-value-and-type-world.test.ts)

## 目录

- [x] Introduction to Deriving Types in TypeScript
- [x] The keyof Operator
- [x] The typeof Operator
- [x] No Creating Runtime Values from Types
- [x] Deriving Types with Classes
- [ ] Enums as Types and Values in TypeScript
- [ ] The this Keyword in TypeScript
- [ ] Using the Same Name for Values and Types in TypeScript
- [ ] Creating Types from Complex Function Parameters
- [ ] Extracting Return Types from Functions
- [ ] Extract the Return Type from an Async Function
- [ ] Access Specific Values in an as const Object
- [ ] Pass a Union to an Indexed Access Type
- [ ] Extract a Union of All Values from an Object
- [ ] Create a Union from an as const Array
