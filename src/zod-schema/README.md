# Zod

> Zod 的看家场景——边界设卡，`unknown` 进、可信类型出,不满足条件就直接报错。

不仅能够提供类型还能够进行运行时校验，设卡既能够在类型系统也能够在运行时

## 扫盲

### 🔥类型层面的元数据挂载

模拟`zod.infer<>`的原理

[meta-types.test.ts](./meta-types.test.ts)

```typescript
declare const _brand: unique symbol

type Brand<T, TBrand> = T & {
  [_brand]: TBrand
}

type ParseFunc<T> = (input: unknown) => T

// 造一个"盒子"类型，把泛型 T 挂到一个叫 [品牌] 的字段上

type Box<T> = Brand<
  {
    _type: T
    parse: ParseFunc<T>
  },
  "box"
>

// 添加Branded Type限制Box类型对象由这个函数产生
//  建一个"盒子值"。函数用泛型 T 接住传入的类型信息
function box<T>(parse: ParseFunc<T>) {
  return { parse } as Box<T>
}

// 建一个"认数字"的盒子
const NumberBox = box((input: unknown) => {
  if (typeof input !== "number") {
    throw new Error("Need number type")
  }
  return input
})

type Infer<T> = T extends Box<infer U> ? U : never

// type r: number
//  取：从值里把类型捞出来
type R = Infer<typeof NumberBox>
```

---

```
类型层面的元数据挂载

 ┌───────────────────────── 类型层 T 的旅程 ─────────────────────────┐
 │                                                                    │
 │   ① 诞生          ② 接住          ③ 挂载          ④ 取出           │
 │  parse 返回  ──►  box<T> 推断 ──►  Box<T> 收纳 ──►  Infer 解构     │
 │   number          T = number       _type: number    U = number      │
 │                                                                    │
 └───────────────┬───────────────────────────────┬────────────────────┘
                 │                               │
        ┌────────▼────────┐             ┌────────▼────────┐
        │  as Box<T>      │             │  R = number ✅  │
        │  （越界断言）    │             │  （贯通完成）    │
        └────────┬────────┘             └─────────────────┘
                 │
 ┌───────────────▼─────────────── 值层 真正发生的事 ──────────────────┐
 │                                                                    │
 │   const NumberBox = { parse: fn }        ← 运行时对象只有这一个字段  │
 │                                                                    │
 │   NumberBox._type     === undefined     （类型说有，运行时没有）    │
 │   NumberBox[_brand]   === undefined     （类型说有，运行时没有）    │
 │                                                                    │
 └────────────────────────────────────────────────────────────────────┘
```

## 核心

### `parse`运行时检查

Zod 的 `parse` 是“ **验，验不过就炸** ”,`parse` 的价值不在“转”，在“拦”

[01-number.test.ts](./01-number.test.ts)

```TypeScript
export const toString = (num: unknown) => {
  // 进函数先别碰 num，拿 Zod 的 number schema 在门口把它验了。
  // 验得过，它才是个真 number，你再 String()；验不过，让 Zod 直接抛，别让它流进 String。
  const parsed = numberParser.parse(num)
  return String(parsed)
}
```

### 校验接口

1. Zod 的 `z.object` 默认会"剥掉"没声明的字段（strip）
2. 面对不信任的外部数据，你不用描述它的全部，只需要描述你"要用"的那部分——object schema 会替你把剩下的挡干净。 这叫"够用即止"，是 Zod 在边界设卡的核心心法。

[02-object.test.ts](./02-object.test.ts)

```typescript
const PersonResult = z.object({
  name: z.string(),
})

export const fetchStarWarsPersonName = async (id: string) => {
  const data = await fetch(
    "https://www.totaltypescript.com/swapi/people/" + id + ".json",
  ).then((res) => res.json())

  console.log(">>>(data) ", data)
  const parsedData = PersonResult.parse(data)
  console.log(">>>(PersonResult) ", parsedData)

  return parsedData.name
}
```

`PersonResult.parse(data)`运行时真的新建一个对象，只把 schema 里声明的 name 拷过去，其余字段一并扔掉，返回这个新对象。 这个"扔"的动作，是 parse 函数运行时亲手干的，跟 TS 类型没有半毛钱关系。TS 类型编译期就没了，救不了你也砍不了你；真正动手剥字段的是 Zod 那段跑起来的 JS。

```typescript
>>>(data)  { name: 'Luke Skywalker', height: '172', mass: '77', ... }  // ← fetch 拿到的原始货，一个没少
>>>(PersonResult)  { name: 'Luke Skywalker' }                          // ← parse 吐出来的，只剩 name
```

---

如果api返回没有`zod.object({namenotexist: ...})`需要的字段，直接抛错：

```typescript
ZodError: [
  {
    expected: "string",
    code: "invalid_type",
    path: ["namenotexist"],
    message: "Invalid input: expected string, received undefined",
  },
]
```

### 数组类型

[03-array.test.ts](./03-array.test.ts)

```TypeScript
const StarWarsPerson = z.object({
  name: z.string(),
})

const StarWarsPeopleResults = z.object({
  results: z.array(StarWarsPerson),
})
```

### `z.infer`从Schema反推出类型

[z.ZodType](../Advanced-TypeScript-Patterns/05-External-Libraries/README.md#zod类型推断)

[04-infer.test.ts](./04-infer.test.ts)

```TypeScript
type StarWarsPeopleResultsType = z.infer<typeof StarWarsPeopleResults>
```

### 可选属性

[05-optional.test.ts](./05-optional.test.ts)

```TypeScript
const Form = z.object({
  name: z.string(),
  phoneNumber: z.string().optional(),
  //                     ^ 🕵️‍♂️
})

/*
type FormType = {
    name: string;
    phoneNumber?: string | undefined;
}
 */
type FormType = z.infer<typeof Form>
```

### 🔥默认值

`default()` 会让一个 `schema` 长出**两套类型**。 这是它比 `.optional()` 值钱的地方

[06-default.test.ts](./06-default.test.ts)

Zod 的看家场景——边界设卡，`unknown` 进、可信类型出。

> 签名字面量写 unknown 还是写 FormInput，本质是“你信不信调用方”的选择，边界代码永远默认不信。

`z.input`提取类型

```typescript
type FormInput = z.input<typeof Form> // { repoName: string; keywords?: string[] | undefined }
type FormOutput = z.infer<typeof Form> // { repoName: string; keywords: string[] }
```

```typescript
const Form = z.object({
  repoName: z.string(),
  keywords: z.array(z.string()).default([]), // 默认值
})

/*
const validateFormInput: (values: unknown) => {
    repoName: string;
    keywords: string[];
}
*/
export const validateFormInput = (values: unknown) => {
  // 从unknown变成具体的类型
  const parsedData = Form.parse(values)

  return parsedData
}
```

### 只允许指定的类型

[07-union.test.ts](./07-union.test.ts)

编译期自动补全只弹这两个，运行时也只放这两个，类型与校验严丝合缝

1. `z.union + z.literal`
2. `z.enum(["a", "b"])` 等价于 `z.union([z.literal("a"), z.literal("b")])`

```TypeScript
const Form = z.object({
  repoName: z.string(),
  privacyLevel: z.union([z.literal("private"), z.literal("public")]),
  // 或者
  privacyLevel: z.enum(["private", "public"]),
})

/**
type FormType = {
 repoName: string;
 privacyLevel: "private" | "public";
}
*/
type FormType = z.infer<typeof Form>
```

### ✅️规则校验(定义校验器)

`.min()/.max()/.email()/.url()` 这些就是“校验链”，一条条串起来对字段加约束；能传自定义 message 就传，把报错文案焊死在自己手里

[08-validations.test.ts](./08-validations.test.ts)

```typescript
const Form = z.object({
  name: z.string(),
  phoneNumber: z
    .string()
    .min(5, "字符串必须至少包含5个字符")
    .max(20, "String must contain at most 20 character(s)")
    .optional(),
  email: z.email("Invalid email"),
  website: z.url("Invalid url").optional(),
})

/**
type FormType = {
 name: string;
 email: string;
 phoneNumber?: string | undefined;
 website?: string | undefined;
}
 */
type FormType = z.infer<typeof Form>
```

### 合并属性

[09-composing-objects.test.ts](./09-composing-objects.test.ts)

推荐是用`extend`的形式

```TypeScript
const ObjectWithId = z.object({
  id: z.uuid(),
})

// 推荐
const User = ObjectWithId.extend({
  name: z.string(),
})
```

### 😊transform

` transform`拿到 `parse` 通过后的值，把它加工成任意别的东西返回

[10-transform.test.ts](./10-transform.test.ts)

```TypeScript
const StarWarsPerson = z
  .object({
    name: z.string().transform((name) => {
      return `${PREFIX} ${name}`
    }),
  })
  .transform((person) => ({
    ...person,
    nameAsArray: person.name.split(" "),
  }))

const StarWarsPeopleResults = z.object({
  results: z.array(StarWarsPerson),
})

/**
type StarWarsPeopleResultsType = {
  results: {
    nameAsArray: string[];
    name: string;
  }[];
}
 */
type StarWarsPeopleResultsType = z.infer<typeof StarWarsPeopleResults>
```

## 目录

- [x] Runtime Type Checking with Zod
- [x] Verify Unknown APIs with an Object Schema
- [x] Create an Array of Custom Types
- [x] Extract a Type from a Parser Object
- [x] Make Schemas Optional
- [x] Set a Default Value with Zod
- [x] Be Specific with Allowed Types
- [x] Complex Schema Validation
- [x] Reduce Duplicated Code by Composing Schemas
- [x] Transform Data from Within a Schema

## 小结

| **阶段**     | **章节** | **你拿到的能力**                                                    |
| ------------ | -------- | ------------------------------------------------------------------- |
| **入门**     | 1-2      | `z.object`/`z.array`/`parse`，把不可信的`unknown`在边界验成可信类型 |
| **类型打通** | 3-4      | `z.infer`一份 schema 派生两套类型，schema 是唯一事实源              |
| **修饰器**   | 5-6      | `.optional()`留白、`.default()`兜底，还有 input/output 双类型的分家 |
| **收窄**     | 7-8      | `union`+`literal`锁死取值、校验链 + 自定义 message 焊死文案         |
| **组合**     | 9        | `.extend`/`.merge`/spread，一份定义多处复用，DRY                    |
| **变形**     | 10       | `.transform`从"守门员"升级成"加工厂"，验完还能改形状                |
