# Annotations and Assertions

类型注解与类型断言

> 让TypeScript编译器更好的理解开发者的意图

## 核心

### `as` 补充信息

> Provide Additional Information to TypeScript — when TypeScript can't infer something, you tell it.
>
> 向 TypeScript 补充信息：当编译器推不出来时，由你告诉它。

[141-as-and-as-any.test.ts](./141-as-and-as-any.test.ts)

`as any` 不是「提供信息」，是「销毁信息」

```typescript
const data = new FormData(e.target as HTMLFormElement) // HTMLFormElement 是把知道的实情补给它
const data = new FormData(e.target as any) // any 是撒谎撒到底
```

最优解是：先收窄再传

```typescript
if (!(e.target instanceof HTMLFormElement)) {
  throw new Error("Expected submit event from a form")
}
const data = new FormData(e.target) // 这里 e.target 已经是 HTMLFormElement，不用断言
```

#### 多重断言

> 钻类型系统的空子(类型系统的缺陷)

先转成一个“啥都能装”或“啥都不是”的类型，再转到目标，示例如下：(实际开发中几乎不用)

```typescript
const num2 = "hello" as unknown as number // 跳板：unknown
const num3 = "hello" as any as number // 跳板：any
const num4 = "hello" as never as number // 跳板：never
```

### `zod`处理any

`zod` 运行时真校验，类型自动推出来

注意点：不要把每个 `JSON.parse`、每个 `fetch` 结果都无脑套 zod——**内部可信数据、写死的字面量，用不着**，杀鸡别用牛刀。边界数据（网络、用户、文件、localStorage）才配得上它

[142-global-typings-use-any.test.ts](./142-global-typings-use-any.test.ts)

`JSON.parse`返回的时any

```typescript
const getObj = () => {
  const Schema = z.object({ a: z.number(), b: z.number() })
  const obj = Schema.parse(JSON.parse('{ "a": 123, "b": 456 }'))
  return obj
}
```

### `!`非空断言

非空断言（Non-null Assertion）：在值后面加个 `!`，跟编译器说“这玩意儿肯定不是 null/undefined，别查了”。它把类型里的 null | undefined 一刀切掉。[143.5-non-null-assertions.test.ts](./143.5-non-null-assertions.test.ts)

### `@ts-指令`

| 指令             | 范围     | 干啥                | 压不到错时                 | 用不用                 |
| ---------------- | -------- | ------------------- | -------------------------- | ---------------------- |
| @ts-ignore       | 下一行   | 忽略该行所有报错    | 闷声不响，变死代码         | 少用                   |
| @ts-expect-error | 下一行   | 压错+声明"预期有错" | 反报 Unused directive 催删 | 首选（测试常用）       |
| @ts-nocheck      | 整个文件 | 全文件关检查        | 不适用（全关没对账）       | 最后手段，仅限迁移救火 |

### ✅️`satisfies`

> satisfies 校验一个值符合某类型、但不改变它的推断类型——既守住约束（写错形状/访问不存在的键照样报错），又保住精确形状

既要约束形状、又不想丢精确类型 [146-satisfies.test.ts](./146-satisfies.test.ts)

#### 保留`keyof`的信息

[146.5-typeof-keyof-and-satisfies-keyword.test.ts](./146.5-typeof-keyof-and-satisfies-keyword.test.ts)

`satisfies`与在前面声明类型的区别

```typescript
type Configuration = Record<
  string,
  {
    apiBaseUrl: string
    timeout: number
  }
>

const configurations = {
  development: {
    apiBaseUrl: "http://localhost:8080",
    timeout: 5000,
  },
  // ...
} satisfies Configuration

// 保留完整的信息：type Environment = "development" | "production" | "staging"
type Environment = keyof typeof configurations

// 与
const configurations: Configuration = {
  development: {
    apiBaseUrl: "http://localhost:8080",
    timeout: 5000,
  },
  // ...
}

// 丢失了精确推导，只剩string: type Environment = string
type Environment = keyof typeof configurations
```

#### ✅️`as const satisfies`

1. 要深只读 + 字面量精确
2. 满足属性约束

[148-satisfies-with-as-const.test.ts](./148-satisfies-with-as-const.test.ts)

#### `variable annotations` vs `satisfies` vs `as`

[147-satisfies-vs-as-vs-variable-annotations.test.ts](./147-satisfies-vs-as-vs-variable-annotations.test.ts)

|                   | 变量注解`: T`                  | `satisfies T`                      | `as T`                             |
| ----------------- | ------------------------------ | ---------------------------------- | ---------------------------------- |
| **本质**          | 声明「这变量是 T」             | 校验「这值符合 T」                 | 断言「我担保它是 T」               |
| **改不改类型**    | **钉成 T**（覆盖推断）         | **不动**（保留原推断）             | **改成 T**（强制覆盖）             |
| **检查不检查**    | ✅ 赋值时查                    | ✅ 校验时查                        | ❌ 不查，你说了算                  |
| **精确形状**      | ❌ 丢失（联合/索引签名吞细节） | ✅**保住**（字面量、具体键、分支） | ❌ 丢失                            |
| **多余键/拼错键** | 索引签名下漏网                 | ✅ 拦得住                          | 索引签名下漏网                     |
| **语义**          | 套模子                         | 验货                               | 盖章                               |
| **风险**          | 读时类型模糊                   | **最安全**                         | 骗编译器，运行时不保               |
| **正解场景**      | 动态加键、主动要宽类型         | 写死的配置、既要约束又要精确       | 值运行时必然符合、编译器推断够不着 |

## 目录

- [x] Required vs Unnecessary Annotations
- [x] Provide Additional Information to TypeScript
- [x] Global Typings use any
- [x] The Limits of as in TypeScript
- [x] Non-null Assertions
- [x] The @ts-ignore Directive in TypeScript
- [x] The @ts-expect-error Directive in TypeScript
- [x] The @ts-nocheck Directive in TypeScript
- [x] Improve Type Annotations with the satisfies Operator
- [x] Using satisfies with keyof and typeof in TypeScript
- [x] Comparing as, satisfies, and Variable Annotations in TypeScript
- [x] The satisfies Keyword and Deeply Read-Only Objects in TypeScript

### 小结

1. **能推的别注，推不动的（参数）才注。**
2. **能收窄就别断言，`!` 和 `as` 是免责声明不是日常工具。**
3. **`:` 套模子、`satisfies` 验货、`as` 盖章——要精确就 `satisfies`。**
