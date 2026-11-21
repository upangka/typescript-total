# Objects

## 核心总结

1. 扩展属性

`&`Intersection Type 交叉类型 From [081-extend-object-using-intersections.test.ts](./081-extend-object-using-intersections.test.ts)

`interface` [082-extend-object-using-interfaces.test.ts](./082-extend-object-using-interfaces.test.ts)

2. 索引签名（`Index Signature`）

Allow Dynamic Keys（允许动态键） [084-index-signatures.test.ts](./084-index-signatures.test.ts) 同时也可以使用`Help Type: Record`代替

预定义key [085-index-signatures-with-defined-keys.test.ts](./085-index-signatures-with-defined-keys.test.ts)

```TypeScript
interface RequiredScores {
  math: number
  english: number
}

interface Scores extends RequiredScores {
  [subject: string]: number
}
```

3. 内置PropertyKey

[086-property-key-type.test.ts](./086-property-key-type.test.ts)

```typescript
declare type PropertyKey = string | number | symbol
```

4. `Record`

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

## 目录

- [x] Extending Objects in TypeScript
- [x] Extend an Object Using Interfaces in TypeScript
- [x] Extending Incompatible Properties
- [x] Comparing Intersection and Interface Extends in TypeScript
- [x] **Allow Dynamic Keys in TypeScript Types**
- [x] Allow Any String Key while Supporting Default Properties
- [x] Supporting Different Types of Keys in TypeScript
- [ ] Restricting Object Keys in TypeScript
- [ ] An Issue with Duplicate Interfaces
- [ ] Working with Partial Data from a Type
- [ ] Exclude a Property from an Interface
- [ ] A Quirk of Omit in TypeScript
- [ ] Understanding Distributive Omit and Pick in TypeScript
- [ ] Excluding Fields from a TypeScript Type
- [ ] Making Type Properties Required in TypeScript
- [ ] Specifying a Type with Shared Properties in TypeScript
- [ ] Mutability
