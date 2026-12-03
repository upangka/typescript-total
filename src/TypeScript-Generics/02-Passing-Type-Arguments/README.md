# Passing Type Arguments

## 核心

| 内容                                | 代码                                                                                                       | 等级 |
| :---------------------------------- | :--------------------------------------------------------------------------------------------------------- | ---- |
| ✅️Add Type Parameters to a Function | [07-create-new-set.test.ts](./07-create-new-set.test.ts)                                                   | 2    |
| ✅️Defaults in Type Parameters       | [08-default-generics.test.ts](./08-default-generics.test.ts)                                               | 2    |
| ✅️Infer Types from Type Arguments   | [09-generics-in-type-arguments-in-arguments.test.ts](./09-generics-in-type-arguments-in-arguments.test.ts) | 5    |
| ✅️Strongly Type a Reduce Function   | [10-reduce.test.ts](./10-reduce.test.ts)                                                                   | 5    |
| ✅️Avoid any Types with Generics     | [11-data-fetcher.test.ts](./11-data-fetcher.test.ts)                                                       | 5    |
| ✅️Passing Type Arguments in cal.com |                                                                                                            |      |
| ✅️Improving Code Maintainability    |                                                                                                            |      |

### 🔥泛型贯通: Class的实例泛型提取

Infer Types from Type Arguments

[09-generics-in-type-arguments-in-arguments.test.ts](./09-generics-in-type-arguments-in-arguments.test.ts)

泛型贯通就是：一个类型 T 像一根线，从入口穿进去，绕过构造函数、存进字段、被方法吐出来、再喂给下一个函数、再构造新对象……一路穿到底，中途不掉、不糊、不变形。

```TypeScript
// component的类型Component<{a: number;b: number;c: number;}>
  const component = new Component({ a: 1, b: 2, c: 3 })
// 签名 <T>(component: Component<T>) —— 从 Component<T> 反解出 T
  const clonedComponent = cloneComponent(component)
```

```typescript
┌──────────────────────────────────────────────────────────────────────┐
 │   泛型「贯通」— TProps 这根线，从 new 一路穿到 getProps，中途不掉色  │
 └──────────────────────────────────────────────────────────────────────┘

  class Component<TProps> {          ← TProps 是【类上钉死的一根线】
      private props: TProps           ← 字段类型 = 那根线
      constructor(props: TProps)      ← 入口：实参类型钉进线
      getProps = () => this.props     ← 出口：把线原样吐出来
  }

  ═══════════════ 第 1 段：造 component，线被打进桩里 ═══════════════

  new Component({ a: 1, b: 2, c: 3 })
        │
        │  ① 从实参（对象字面量【值】）推断 TProps
        │     属性位置可变 → 拓宽：1→number
        ▼
  ┌───────────────────────────────────────────────────────────────────┐
  │  TProps 推断为 { a: number; b: number; c: number }   ← 线定型了   │
  │  （注意：这是【值层】推断）│
  └───────────────────────────────────────────────────────────────────┘
        │
        │  ② TProps 钉进实例：component: Component<{a:number;b:number;c:number}>
        ▼
  component ── 身上带着线 TProps = { a: number; b: number; c: number }

  ═══════════════ 第 2 段：cloneComponent，线被「接力」传下去 ═══════════════

  cloneComponent(component)
        │
        │  ③ 签名 <T>(component: Component<T>) —— 从 Component<T> 反解出 T
        │     传入的是 Component<{a:number;b:number;c:number}>
        │     ⟹ T = { a: number; b: number; c: number }  ← 线被认领，没断
        ▼
  ┌───────────────────────────────────────────────────────────────────┐
  │  component.getProps()  返回类型 = TProps = T                        │
  │  → 拿到 { a: number; b: number; c: number } 的值                    │
  │  → new Component(那个值)  再推一次 TProps                           │
  │     —— 这次传入的是【已定型类型的值】，不是新鲜字面量，不再拓宽    │
  │  → 新实例: Component<{ a: number; b: number; c: number }>          │
  └───────────────────────────────────────────────────────────────────┘
        │
        ▼
  clonedComponent ── 身上带着【同一根线】TProps = { a: number; b: number; c: number }

  ═══════════════ 第 3 段：getProps，线从出口原样抽出 ═══════════════

  clonedComponent.getProps()
        │  getProps 返回 this.props，类型是 TProps
        ▼
  result: { a: number; b: number; c: number }    ✅ 跟测试期望一字不差
```

### Strongly Type a Reduce Function

[10-reduce.test.ts](./10-reduce.test.ts)

interface Array`<T>`从数组元素中捕获了元素类型`{name: string}`, reduce`<u>` 显示声明为`Record<string,{name: string}>`

```TypeScript
// 原始的类型推导：Array<{ name: string; }>.reduce<{}>
/*
interface Array<T>{
    reduce<U>(callbackfn: (previousValue: U, currentValue: T, currentIndex: number, array: T[]) => U, initialValue: U): U;
}
*/
const obj = array.reduce((accum, item) => {
  accum[item.name] = item
  return accum
}, {})

// 第一种
const obj = array.reduce((accum: Record<string, { name: string }>, item) => {
  accum[item.name] = item
  return accum
}, {})
// 第二种推荐✅️
const obj = array.reduce<Record<string, { name: string }>>((accum, item) => {
  accum[item.name] = item
  return accum
}, {})
```

### 🔥fetch的添加类型

[11-data-fetcher.test.ts](./11-data-fetcher.test.ts)

正常强转化

```TypeScript
const fetchData = async <TData>(url: string) => {
  const data = await fetch(url).then(
    (response) => response.json() as Promise<TData>,
  )
  return data
}

it("Should fetch data from an API", async () => {
  const data = await fetchData<{ name: string }>(
    "https://swapi.py4e.com/api/people/1",
  )
  expect(data.name).toEqual("Luke Skywalker")

  type tests = [Expect<Equal<typeof data, { name: string }>>]
})
```

使用zod，z.ZodType`<T>`已经能够提取出T的类型了,使用zod的好处就是在编译器和运行期都能校验，双轨道

```TypeScript
类型轨道（编译期，TS 看）:   T ← PersonSchema 认领 → Promise<T> → await → { name: string }
                                ↑                                        ↓ 咬合
  值轨道  （运行期，真跑）:    fetch → json() 得 any → schema.parse(any) → 验过的真数据
```

```TypeScript
const fetchData = async <T>(url: string, schema: z.ZodType<T>): Promise<T> => {
  const data = await fetch(url).then((response) => response.json())
  return schema.parse(data)
}

it("Should fetch data from an API", async () => {
  const PersonSchema = z.object({
    name: z.string(),
  })

  const data = await fetchData(
    "https://swapi.py4e.com/api/people/1",
    PersonSchema,
  )
  expect(data.name).toEqual("Luke Skywalker")

  type tests = [Expect<Equal<typeof data, { name: string }>>]
})
```

```TypeScript
┌──────────────────────────────────────────────────────────────────────┐
 │   fetchData<T> 的贯通 — T 从 schema 里被认领，穿 parse，保色吐给 data │
 └──────────────────────────────────────────────────────────────────────┘

  fetchData = async <T>(url: string, schema: z.ZodType<T>): Promise<T> => {...}
  └─ T 是那根线：入口绑在 schema 上，出口吐在 Promise<T> 上 —— 同一个占位符

  ══════════════ 第 1 段：调用处，线在 schema 上「定型」══════════════

  const PersonSchema = z.object({ name: z.string() })
        │
        │  ① PersonSchema 的类型是 ZodObject<{name: ZodString}>
        │     它的「输出类型」= { name: string }
        ▼
  ┌───────────────────────────────────────────────────────────────────┐
  │  fetchData(url, PersonSchema)                                       │
  │  签名要 schema: z.ZodType<T> —— 编译器拿 PersonSchema 一对形状      │
  │  ⟹ T 被反解为 { name: string }      ← ★线在这儿被认领、染上色★     │
  └───────────────────────────────────────────────────────────────────┘
        │  T = { name: string } 已定型，往下传
        ▼
  ══════════════ 第 2 段：函数体内，线穿 parse ══════════════

  ┌───────────────────────────────────────────────────────────────────┐
  │  const data = await fetch(url).then(r => r.json())                   │
  │       → data: any（fetch 的 json() 就返 any，类型断层，不可信）       │
  │                                                                       │
  │  return schema.parse(data)                                           │
  │       → parse 签名：(input: unknown) => T   ← 线从这儿接上！         │
  │       → 运行时：真拿 PersonSchema 验 data，验不过抛 ZodError          │
  │       → 类型层：返回值钉死为 T = { name: string }                     │
  └───────────────────────────────────────────────────────────────────┘
        │  返回 Promise<T> = Promise<{ name: string }>
        ▼
  ══════════════ 第 3 段：await 拆壳，线吐到 data ══════════════

  const data = await fetchData(...)
        │  await 剥掉 Promise，拿到 T
        ▼
  data: { name: string }      ✅ 线全程没掉色，跟测试期望一字不差
```

## 目录

- [x] Add Type Parameters to a Function
- [x] Defaults in Type Parameters
- [x] Infer Types from Type Arguments
- [x] Strongly Type a Reduce Function
- [x] Avoid any Types with Generics
- [x] Passing Type Arguments in cal.com
- [x] Improving Code Maintainability
