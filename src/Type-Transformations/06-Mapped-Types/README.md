# Mapped Types

```
[K in union] 可分派distributive
```

## 核心

| 内容                                                    | 代码                                                                                                 | 等级 |
| :------------------------------------------------------ | :--------------------------------------------------------------------------------------------------- | ---- |
| ✅️Map Over a Union to Create an Object                  | [29-union-to-object.test.ts](./29-union-to-object.test.ts)                                           | 5    |
| ✅️Mapped Types with Objects                             | [30-k-in-keyof.test.ts](./30-k-in-keyof.test.ts)                                                     | 3    |
| ✅️Transforming Object Keys in Mapped Types              | [31-k-in-keyof-as.test.ts](./31-k-in-keyof-as.test.ts)                                               | 5    |
| ✅️How Excaldraw uses Mapped Types to Save Lines of Code |                                                                                                      |      |
| ✅️Conditionally Extract Properties from Object          | [32-never-in-key-remapping.test.ts](./32-never-in-key-remapping.test.ts)                             | 5    |
| ✅️Map a Discriminated Union to an Object                | [33-discriminated-union-to-object.test.ts](./33-discriminated-union-to-object.test.ts)               | 5    |
| ✅️Map an Object to a Union of Tuples                    | [34-object-to-union-of-tuples.test.ts](./34-object-to-union-of-tuples.test.ts)                       | 4    |
| ✅️Transform an Object into a Union of Template Literals | [35-object-to-union-of-template-literals.test.ts](./35-object-to-union-of-template-literals.test.ts) | 2    |
| ✅️Transform a Discriminated Union into a Union          | [36-discriminated-union-to-union.test.ts](./36-discriminated-union-to-union.test.ts)                 | 5    |

### Conditionally Extract Properties from Object

`never`类型作为key会消失

```typescript
// {}
type T = {
  [K in never]: string
}
```

利用这点可以用作过滤

[32-never-in-key-remapping.test.ts](./32-never-in-key-remapping.test.ts)

```typescript
type OnlyIdKeys<T> = {
  [
    K in keyof T as K extends `${string}${"id" | "Id"}${string}` ? K : never
  ]: T[K]
}
```

### Map an Discriminated Union to an Object

将一个可辨别的联合类型转换为一个对象类型

[33-discriminated-union-to-object.test.ts](./33-discriminated-union-to-object.test.ts)

```TypeScript
type Route =
  | {
      route: "/"
      search: {
        page: string
        perPage: string
      }
    }
  | { route: "/about"; search: {} }
  | { route: "/admin"; search: {} }
  | { route: "/admin/users"; search: {} }
```

```TypeScript
// 这个很巧妙
// type Routes = "/" | "/about" | "/admin" | "/admin/users"
type Routes = Route["route"]
type RoutesObject = {
  [R in Route["route"]]: Extract<Route, { route: R }>["search"]
}

// 方法二
type RoutesObject = {
  [R in Route as R["route"]]: R["search"]
}
```

### Map an Object to a Union of Tuple

利用公共key，最后的`[keyof Values]`

[34-object-to-union-of-tuples.test.ts](./34-object-to-union-of-tuples.test.ts)

```typescript
// 有相同的key
type ValuesAsUnionOfTuples = {
  [K in keyof Values]: [K, Values[K]]
}[keyof Values]
```

### Transform a Discriminated Union into a Union

[36-discriminated-union-to-union.test.ts](./36-discriminated-union-to-union.test.ts)

注意公共key的利用

```TypeScript
type Fruits =
  | {
      name: "apple"
      color: "red"
    }
  | {
      name: "banana"
      color: "yellow"
    }
  | {
      name: "orange"
      color: "orange"
    }

// 公共key:  "apple" | "banana" | "orange"
type Keys = Fruits["name"]

type TransformedFruits = {
  [F in Fruits as F["name"]]: `${F["name"]}:${F["color"]}`
}[Keys]


// 最终的形式
type TransformedFruits = {
  [F in Fruits as F["name"]]: `${F["name"]}:${F["color"]}`
}[Fruits["name"]]
```

## 目录

- [x] Map Over a Union to Create an Object
- [x] Mapped Types with Objects
- [x] Transforming Object Keys in Mapped Types
- [x] How Excaildraw uses Mapped Types to Save Lines of Code
- [x] Conditionally Extract Properties from Object
- [x] Map a Discriminated Union to an Object
- [x] Map an Object to a Union of Tuples
- [x] Transform an Object into a Union of Template Literals
- [x] Transform a Discriminated Union into a Union
