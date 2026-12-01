# Unions and Indexing

联合类型就像是一个多元宇宙，代表了代码不同的可能性，每一个值都会分支出去不同的方向 `Exclude 和 Extract`都是处理联合类型的，他两功能正好想法

```TypeScript
// type Ex = string | number | symbol
type Ex = keyof any


type Record<K extends keyof any, T> = {
    [P in K]: T;
};
```

## 核心

| 内容                                                   | 代码                                                                                                 | 备注       |
| :----------------------------------------------------- | :--------------------------------------------------------------------------------------------------- | ---------- |
| ✅️Understand The Terminology Around Unions             | [05-terminology.test.ts](./05-terminology.test.ts)                                                   |            |
| ✅️Extracting Members of a Discriminated Union          | [06-extract-from-discriminated-union.test.ts](./06-extract-from-discriminated-union.test.ts)         | ⭐⭐⭐     |
| ✅️Excluding Parts of a Discriminated Union             | [07-exclude-from-discriminated-union.test.ts](./07-exclude-from-discriminated-union.test.ts)         | ⭐⭐⭐     |
| ✅️The Power of Union Types in TypeScript               | [08-indexed-access.test.ts](./08-indexed-access.test.ts)                                             |            |
| ✅️Extract Object Properties into Individual Types      | [09-discriminated-union-to-discriminator.test.ts](./09-discriminated-union-to-discriminator.test.ts) | ⭐⭐⭐     |
| ✅️Extract the Discriminator from a Discriminated Union |                                                                                                      |            |
| ✅️Resolve an Object's Values as Literal Types          | [10-as-const.test.ts](./10-as-const.test.ts)                                                         |            |
| ✅️Create a Union From an Object's Values               | [11-indexed-access-with-unions.test.ts](./11-indexed-access-with-unions.test.ts)                     | ⭐⭐⭐⭐⭐ |
| ✅️Get All of an Object's Values                        | [12-get-object-values.test.ts](./12-get-object-values.test.ts)                                       | ⭐⭐⭐     |
| ✅️Create Unions out of Array Values                    | [13-get-array-value.test.ts](./13-get-array-value.test.ts)                                           | ⭐⭐⭐     |

### 提取对象中的值为union

[11-indexed-access-with-unions.test.ts](./11-indexed-access-with-unions.test.ts)

```typescript
// 直接Index accessing
type IndividualProgram = ProgramModeEnumMapType[
  | "ONE_ON_ONE"
  | "SELF_DIRECTED"
  | "PLANNED_ONE_ON_ONE"
  | "PLANNED_SELF_DIRECTED"]

// 比较优秀的写法
type IndividualProgram = Exclude<
  ProgramModeEnumMapType[keyof ProgramModeEnumMapType],
  ProgramModeEnumMapType["GROUP" | "ANNOUNCEMENT"]
>
```

甚至可以创建一个泛型工具类进行提取:

```TypeScript
type ValueOf<T> = T[keyof T]
export type IndividualProgram = Exclude<
  ValueOf<ProgramModeEnumMapType>,
  ProgramModeEnumMapType["GROUP" | "ANNOUNCEMENT"]
>
```

## 目录

- [x] Understand The Terminology Around Unions
- [x] Extracting Members of a Discriminated Union
- [x] Excluding Parts of a Discriminated Union
- [x] The Power of Union Types in TypeScript
- [x] Extract Object Properties into Individual Types
- [x] Extract the Discriminator from a Discriminated Union
- [x] Resolve an Object's Values as Literal Types
- [x] Create a Union From an Object's Values
- [x] Get All of an Object's Values
- [x] Create Unions out of Array Values
