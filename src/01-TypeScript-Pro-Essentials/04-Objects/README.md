# Objects

## 内置

`Record`,`Pick`,`Omit`,`PropertyKey`,`Partial`,`Required`

[`Extract`](../../Advanced-TypeScript-Patterns/07-Challenges/README.md#extract)

## 核心总结

### 扩展属性

#### `&`Intersection Type 交叉类型

[081-extend-object-using-intersections.test.ts](./081-extend-object-using-intersections.test.ts) 对比 `|` union [096.5-common-keys-of-unions-of-objects.test.ts](./096.5-common-keys-of-unions-of-objects.test.ts)

#### `interface`

[082-extend-object-using-interfaces.test.ts](./082-extend-object-using-interfaces.test.ts) **副作用：** 如果有多个同名的`interface`会合并

### 索引签名（`Index Signature`）

- Allow Dynamic Keys（允许动态键） [084-index-signatures.test.ts](./084-index-signatures.test.ts) 同时也可以使用`Help Type: Record`代替
- 预定义key [085-index-signatures-with-defined-keys.test.ts](./085-index-signatures-with-defined-keys.test.ts)

```TypeScript
interface RequiredScores {
  math: number
  english: number
}

interface Scores extends RequiredScores {
  [subject: string]: number
}
```

### 内置`PropertyKey`

[086-property-key-type.test.ts](./086-property-key-type.test.ts)

```typescript
declare type PropertyKey = string | number | symbol
```

### `Record`

[087-record-type-with-union-as-keys.test.ts](./087-record-type-with-union-as-keys.test.ts)

```TypeScript
type Environment = "development" | "production" | "staging"

type Configurations = Record<
  Environment,
  {
    apiBaseUrl: string
    timeout: number
  }
>

// 等价「映射类型」（Mapped Types）
type Configurations = {
  [env in Environment]: {
    apiBaseUrl: string
    timeout: number
  }
}
```

### `Pick`

Partial Data from a Type 从一个对象类型中提取部分属性，与原对象类型（`Source Of Truth`）强相关 [089-pick-type-helper.test.ts](./089-pick-type-helper.test.ts)

### `Omit`

- 去掉一个对象类型中的属性，也有`Source of Truth`溯源的原理 [091-omit-type-helper.test.ts](./091-omit-type-helper.test.ts)
- **缺点**Omit 遇联合拍扁：遇联合会「先取公共键交集、再删键」，独有字段在取交集那一步就丢了 [093-omit-cant-distribute.test.ts](./093-omit-cant-distribute.test.ts) 使用联合分发 [093-omit-distribute.test.ts](./093-omit-distribute.test.ts)

### `Partial`

`Partial<T>` 就是把 T 的所有属性统一加上 `?`、全变成可选的——用一句话说，它是「类型层面的『随便传几个都行』开关」。
[095-partial-type-helper.test.ts](./095-partial-type-helper.test.ts)

### `Required`

Required`<T>` 把 T 的所有属性上的 `?` 全摘掉，全变成必填 [096-required-type-helper.test.ts](./096-required-type-helper.test.ts)

## 目录

- [x] Extending Objects in TypeScript
- [x] Extend an Object Using Interfaces in TypeScript
- [x] Extending Incompatible Properties
- [x] Comparing Intersection and Interface Extends in TypeScript
- [x] **Allow Dynamic Keys in TypeScript Types**
- [x] Allow Any String Key while Supporting Default Properties
- [x] Supporting Different Types of Keys in TypeScript
- [x] Restricting Object Keys in TypeScript
- [x] An Issue with Duplicate Interfaces
- [x] Working with Partial Data from a Type
- [x] Exclude a Property from an Interface
- [x] A Quirk of Omit in TypeScript
- [x] Understanding Distributive Omit and Pick in TypeScript
- [x] Excluding Fields from a TypeScript Type
- [x] Making Type Properties Required in TypeScript
- [x] Specifying a Type with Shared Properties in TypeScript
