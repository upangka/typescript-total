# Annotations and Assertions

类型注解与类型断言

让TypeScript编译器更好的理解开发者的意图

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

## 目录

- [x] Required vs Unnecessary Annotations
- [x] Provide Additional Information to TypeScript
- [x] Global Typings use any
- [x] The Limits of as in TypeScript
- [x] Non-null Assertions
- [x] The @ts-ignore Directive in TypeScript
- [x] The @ts-expect-error Directive in TypeScript
- [x] The @ts-nocheck Directive in TypeScript
- [ ] Improve Type Annotations with the satisfies Operator
- [ ] Using satisfies with keyof and typeof in TypeScript
- [ ] Comparing as, satisfies, and Variable Annotations in TypeScript
- [ ] The satisfies Keyword and Deeply Read-Only Objects in TypeScript
