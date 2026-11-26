# Branded Types

## 扫盲

### 计算属性名

计算属性名，JS 有 TS 也有；区别是 JS 在运行时算值、TS 在编译期算类型。const 给出字面量类型、编译期能钉死，才能当 key；

[dynamic-key-with-const-type.ts](./dynamic-key-with-const-type.ts)

```typescript
const somekey = "name"

/* ts推断出来的类型
type User = {
    name: "string";
}
*/
type User = {
  [somekey]: "string"
}
```

declare

编译器能够决定`somekey2`的类型，直接替换

```TypeScript
const inner = "name"
declare const somekey2: typeof inner

/*
type Animal = {
  name: string;
}
 */
type Animal = {
  [somekey2]: string
}
```

编译器能够不能够决定somekey1的具体值，退化成索引签名，任意 key

```typescript
declare const somekey1: string

type User = {
  [somekey1]: string
}

// 升级成了索引签名了，key可以随便取
const u: User = {
  name: "some msg",
  xxx: "anoth msg",
}
```

## 核心

## 目录

- [x] Advanced Workshop Welcome
- [x] What is a Branded Type?
- [ ] Form Validation with Branded Types
- [ ] Using Branded Types as Entity Id's
- [ ] Creating Reusable Validity Checks with Branded Types and Type Helpers
- [ ] Creating Validation Boundaries with Branded Types
- [ ] Using Index Signatures with Branded Types
