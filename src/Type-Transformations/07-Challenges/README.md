# Challenges

ascii全景图

`[number]` 拍平 → 联合

```TypeScript
// type Ex = {Pkmer: "Love TypeScript";}
type Ex = {
  [K in "Pkmer"]: "Love TypeScript"
}
```

## 核心

### Transform Path Parameters from Strings to Objects

[37-get-dynamic-path-params.test.ts](./37-get-dynamic-path-params.test.ts)

```TypeScript
type Split<
  T extends string,
  TSperator extends string = "/",
> = T extends `${infer TFirst}${TSperator}${infer TLast}`
  ? [TFirst, ...Split<TLast>]
  : [T]

type ExtractPathParams<T extends string> = {
  [K in Split<T>[number] as K extends `:${infer ID}` ? ID : never]: string
}
```

ASCII 全景图

```TypeScript
┌───────────────────────────────────────────────────────────────┐
 │         ExtractPathParams  —  路由字符串 → 参数对象类型        │
 └───────────────────────────────────────────────────────────────┘

  输入:  "/users/:id/organisations/:organisationId"
                        │
                        │  ① Split<T, "/">
                        │     模板字面量递归劈串
                        ▼
  元组:  ["" , "users" , ":id" , "organisations" , ":organisationId"]
                        │
                        │  ② [number] 拍平 → 联合
                        ▼
  联合:   "" | "users" | ":id" | "organisations" | ":organisationId"
                        │
                        │  ③ 映射 + key 重映射 (as)
                        │     K extends `:${infer ID}` ? ID : never
                        ▼
  过滤:  ":id" ──infer──> "id"
         ":organisationId" ──infer──> "organisationId"
         其余 ──> never (被丢弃)
                        │
                        │  ④ 每个命中键挂 : string
                        ▼
  产出:  { id: string; organisationId: string }
                              ✅
```

### Transform an Object into a Discriminated Union

[38-mutually-exclusive-properties.test.ts](./38-mutually-exclusive-properties.test.ts)

```TypeScript
type MutuallyExclusive<T> = {
  // [K in keyof T]: {K:T[K]} 炸❌️
  // [K in keyof T]: {`${K}`:T[K]} 炸❌️
  // [K in keyof T]: { [P in K]: T[K] } ✅️
  [K in keyof T]: Record<K, T[K]>
}[keyof T]
```

```TypeScript
┌───────────────────────────────────────────────────────────────┐
│      MutuallyExclusive  —  一个大对象 → 单键对象们的联合        │
└───────────────────────────────────────────────────────────────┘

  输入:  interface Attributes { id: string; email: string; username: string }
                        │
                        │  ① 映射: [K in keyof T] 逐键遍历
                        │     Record<K, T[K]>  给每个键单独造个小对象
                        ▼
  临时:  {
           id:       Record<"id",       string>,   // = { id: string }
           email:    Record<"email",    string>,   // = { email: string }
           username: Record<"username", string>,   // = { username: string }
         }
                        │
                        │  ② [keyof T] 索引访问 → 拍平成值的联合
                        ▼
  产出:  { id: string } | { email: string } | { username: string }
                              ✅
```

### Transform a Discriminated Union with Unique Values to an Object

[39-discriminated-union-with-unique-values-to-object.test.ts](./39-discriminated-union-with-unique-values-to-object.test.ts)

```TypeScript
// type RoutesObject = {
//   [R in Route as R["route"]]: R extends { search: any } ? R["search"] : never
// }

type RoutesObject = {
  [R in Route as R["route"]]: R extends { search: infer TSearch }
    ? TSearch
    : never
}
```

ascii全景图:

```TypeScript
┌───────────────────────────────────────────────────────────────┐
 │     RoutesObject  —  判别联合 → 以 route 为键的路由表对象     │
 └───────────────────────────────────────────────────────────────┘

  输入:  Route =                                                    ┐
          { route: "/";        search: { page; perPage } }        │ 判别联合
        | { route: "/about" }                                      │ (4 个成员)
        | { route: "/admin" }                                      │
        | { route: "/admin/users" }                                ┘
                        │
                        │  ① 映射: [R in Route] 逐个成员遍历
                        │     as R["route"]  ← 键重映射：用 route 字段的值当键名
                        ▼
  键位:  "/" | "/about" | "/admin" | "/admin/users"   ← 判别字段的值联合
                        │
                        │  ② 值位: 条件类型 R extends { search: infer TSearch }
                        │     命中 → TSearch；没命中 → never
                        ▼
  产出:  {
           "/":           { page: string; perPage: string },  ← 有 search
           "/about":      never,                              ← 无 search
           "/admin":      never,                              ← 无 search
           "/admin/users": never,                             ← 无 search
         }
                              ✅
```

### 🔥Recursive Types

[40.2-deep-partial.test.ts](./40.2-deep-partial.test.ts)

```TypeScript
type DeepPartial<T> =
  T extends Array<infer U>
    ? Array<DeepPartial<U>>
    : {
        [K in keyof T]?: T[K] extends Record<string, any>
          ? DeepPartial<T[K]>
          : T[K]
      }
```

ascii

```TypeScript
┌──────────────────────────────────────────────────────────────────┐
 │     DeepPartial<T>  —  递归把每层字段变可选，数组外壳保持原样     │
 └──────────────────────────────────────────────────────────────────┘

  DeepPartial<T> 的两条分支（条件类型分流）：
  ┌────────────────────────────────────────────────────────────────┐
  │  T extends Array<infer U> ? Array<DeepPartial<U>>   ← 数组分支  │
  │                           : { [K in keyof T]?: ... } ← 对象分支 │
  └────────────────────────────────────────────────────────────────┘
                        │
  输入:  CourseSubscription = {
           persons: { name: string; city: string; isvip: boolean }[]
           course:  string
         }
                        │
                        │  ① 非数组 → 走对象分支，映射 [K in keyof T] + 加 ?
                        ▼
  ┌─────────────────────────────────────────────────────────────────┐
  │  K = "persons" ：T[K] = {name;city;isvip}[]                      │
  │       → T[K] extends Record<string,any> ? 命中（数组也是对象）    │
  │       → DeepPartial<{name;city;isvip}[]>                         │
  │             → 命中 Array<infer U>，U = {name;city;isvip}          │
  │             → Array< DeepPartial<{name;city;isvip}> >            │
  │                    → 对象分支，逐字段加 ? ：                       │
  │                      name?: string（叶子，非 Record，原样返回）    │
  │                      city?: string                               │
  │                      isvip?: boolean                             │
  │             → { name?: string; city?: string; isvip?: boolean }[] │
  │       ⟹ persons?: { name?; city?; isvip? }[]    ← 数组外壳保留 ✅ │
  ├─────────────────────────────────────────────────────────────────┤
  │  K = "course"  ：T[K] = string                                   │
  │       → T[K] extends Record<string,any> ? 没命中（原始类型）      │
  │       → 走 : T[K]  → 原样 string                                 │
  │       ⟹ course?: string                          ← 只加 ? 不递归 │
  └─────────────────────────────────────────────────────────────────┘
                        │
                        ▼
  产出:  {
           persons?: { name?: string; city?: string; isvip?: boolean }[]
           course?:  string
         }
                              ✅ 与测试期望完全一致
```

#### 对比没有Array分支的情况

[40-deep-partial.test.ts](./40-deep-partial.test.ts)

```typescript
type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends Record<string, any> ? DeepPartial<T[K]> : T[K]
}
```

ascii全景图

```typescript
┌──────────────────────────────────────────────────────────────────┐
 │  DeepPartial（无 Array 分支）— 同态映射的 ? 糊到数组元素上       │
 └──────────────────────────────────────────────────────────────────┘

  DeepPartial<T> = { [K in keyof T]?: T[K] extends Record<string,any> ? DeepPartial<T[K]> : T[K] }
  └─ 同态形状：keyof 的 T 和值位索引的 T 是【同一个 T】→ 编译器认得，对数组做特判

  输入:  CourseSubscription = { persons: Person[]; course: string }
                        │
                        │  ① 第 0 层：T=CourseSubscription（对象，走映射）
                        ▼
  ┌─────────────────────────────────────────────────────────────────┐
  │  K="persons": T["persons"]=Person[]                              │
  │      Person[] extends Record<string,any> ? 命中（数组是对象）     │
  │      → DeepPartial<Person[]>        ← 第 1 层：T=Person[]（数组） │
  │  K="course" : T["course"]=string                                 │
  │      string extends Record ? 没命中 → : string → 原样 string      │
  └─────────────────────────────────────────────────────────────────┘
                        │
                        │  ② 第 1 层：DeepPartial<Person[]>  —— ★undefined 在这诞生★
                        ▼
  ┌─────────────────────────────────────────────────────────────────┐
  │  { [K in keyof Person[]]?: Person[number] extends Record        │
  │                              ? DeepPartial<Person[number]>       │
  │                              : Person[number] }                  │
  │                                                                   │
  │  · 同态映射撞上数组 → 保留数组外壳，把映射【作用到元素类型上】     │
  │  · 元素递归: Person extends Record → DeepPartial<Person>          │
  │       → { name?: string; city?: string; isvip?: boolean }         │
  │  · 映射带的 ? 修饰符 → 在数组元素位上【传播成 | undefined】 ★    │
  │       → (DeepPartial<Person> | undefined)[]                       │
  │  ⟹ ({ name?; city?; isvip? } | undefined)[]         ← 那颗 undefined │
  └─────────────────────────────────────────────────────────────────┘
                        │
                        ▼
  产出:  {
           persons?: ({ name?: string; city?: string; isvip?: boolean } | undefined)[]
           course?:  string
         }
                 ✅ 与测试期望一字不差
```

那颗 `| undefined` 到底哪来的——一句话钉死

> **来自 `DeepPartial<Person[]>` 这一步：同态映射 `{ [K in keyof T]?: ... }` 撞上数组 `T = Person[]` 时，TS 保留数组外壳、把映射作用到元素上；而这个映射带了 `?` 修饰符，`?` 在数组/元组的元素位置上会被编译器「传播成 `| undefined`」——于是每个元素变成 `元素 | undefined`。**

## 目录

- [x] Transform Path Parameters from Strings to Objects
- [x] Transform an Object into a Discriminated Union
- [x] Transform a Discriminated Union with Unique Values to an Object
- [x] Construct a Deep Partial of an Object
