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

#### declare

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

### ✅️唯一 symbol 类型

`unique symbol`

```
// 类型对照                       类比
unique symbol                ↔   "abc"  收窄（具体、唯一的值）
symbol                       ↔   string 拓宽（任意一个 symbol 值）

// 声明方式                       推断类型
const s = Symbol()           ↔   unique symbol
let s = Symbol()             ↔   symbol
const s: symbol = Symbol()   ↔   symbol
```

---

#### `readonly`与`unique symbol`

1. `readonly` 强制的，是那些直接在类型字面量中“凭空”声明为 `unique symbol` 的属性
2. 通过 `typeof` 引用已有 `unique symbol` 的方式，则**被豁免了这项要求**

[unique-symbol](./unique-symbol.ts)

```typescript
// 显示：const brand: typeof brand
declare const brand: unique symbol
declare const arand: symbol
// 显示const a: typeof a
const a: unique symbol = Symbol()
// 显示const b: typeof b
const b = Symbol()

/*
type Foo = {
  readonly someattr: unique symbol;
  otherattr: symbol;
  anotherattr: unique symbol;
  bnotherattr: unique symbol;
  [brand]: unique symbol;
  [arand]: symbol;
}
*/
type Foo = {
  // 声明unique symbol的属性需要readonly
  readonly someattr: unique symbol
  // @ts-expect-error 需要声明为readonly
  otherattr: unique symbol
  // 不需要readonly: 因为不是第一声明
  anotherattr: typeof a
  bnotherattr: typeof b
  [brand]: typeof brand
  [arand]: typeof arand
}
```

---

#### 收窄与拓宽

[symbol.ts](./symbol.ts)

1. 收窄：unique symbol对比字符串字面量，
2. 拓宽：symbol与string

```TypeScript
// ***********************<START>唯一symbol类型（unique symbol type）<START/>***********************
const s1 = Symbol("s1") // 类型为unique symbol: typeof s1
const s2 = Symbol("s1") // 类型为unique symbol: typeof s1

console.log(typeof s1 === typeof s2) // true
// 在ts中这里会提前检查，认为两个unique symbol不一样
// @ts-expect-error 这个比较看起来是无意的，因为 'typeof s1' 和 'typeof s2' 两个类型没有交集。
console.log(s1 === s2) // false

//  放宽类型，tsc不报错
const a: symbol = s1
const b: symbol = s2
console.log(a === b) // false
// ***********************<END>唯一symbol类型（unique symbol type）<END/>***********************

// ***********************<START>字符串字面量类型（string literal type）<START/>***********************
const str1 = "str1"
const str2 = "str2"
// @ts-expect-error ts也认为比较毫无意义
console.log(str1 === str2) // false

// 但是放宽类型就绕过ts的类型检查
const c: string = str1
const d: string = str2
console.log(c === d) // false
// ***********************<END>字符串字面量类型（string literal type）<END/>***********************
```

### string & `{...}`

[string-union](./string-union.ts) 这里为演示string类型扩展其他功能（幽灵功能），为品牌类型建立心智模型，而不是真的扩展功能，因为品牌类型只是在编译期间约束，运行时会被擦除。

```TypeScript
const a: unique symbol = Symbol()
const anotherFn = "自定义拓展方法"

type Brand = string & {
  [anotherFn]: () => typeof a
}

function f(brand: Brand) {
  // 这里演示主要为了让ts的编译能够通过，为品牌类型建立心智模型
  brand.自定义拓展方法()
}
```

### TODO

品牌类型的两种写法

## 核心

## 目录

- [x] Advanced Workshop Welcome
- [x] What is a Branded Type?
- [ ] Form Validation with Branded Types
- [ ] Using Branded Types as Entity Id's
- [ ] Creating Reusable Validity Checks with Branded Types and Type Helpers
- [ ] Creating Validation Boundaries with Branded Types
- [ ] Using Index Signatures with Branded Types
