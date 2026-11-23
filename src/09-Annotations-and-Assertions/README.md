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

## 目录

- [x] Required vs Unnecessary Annotations
- [x] Provide Additional Information to TypeScript
- [x] Global Typings use any
- [ ] The Limits of as in TypeScript
- [ ] Non-null Assertions
- [ ] The @ts-ignore Directive in TypeScript
- [ ] The @ts-expect-error Directive in TypeScript
- [ ] The @ts-nocheck Directive in TypeScript
- [ ] Improve Type Annotations with the satisfies Operator
- [ ] Using satisfies with keyof and typeof in TypeScript
- [ ] Comparing as, satisfies, and Variable Annotations in TypeScript
- [ ] The satisfies Keyword and Deeply Read-Only Objects in TypeScript
