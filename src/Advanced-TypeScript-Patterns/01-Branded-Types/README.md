# Branded Types

`Brand` 的本质 = 拿 `unique symbol` 造一把外部伪造不了的钥匙，在编译期给类型贴个标签，运行时零痕迹。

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

## 核心

### `Branded Type`品牌类型

关键认知： **`as` 是你主动跟编译器说"信我，我知道我在干嘛"，它本来就是逃生舱。** 任何类型系统都挡不住你用 `as` 硬闯，这是设计如此，不是漏洞。
`as` 的真实身份是：类型断言（`type assertion`）= 你在编译期对编译器说的一句"闭嘴，我比你懂，就当它是这个类型"。它不是像Java那样的强制类型转换
Brand 的全部意义：**它把"随手就能传"变成"必须显式表态"。as 这里可以理解为盖章动作**

Brand 和 `as` 是**锁和钥匙**的关系：

- Brand 是 **锁** ——默认关着，普通值进不来。
- `as` 是 **钥匙** ——但 Brand 的意义是让你 **把钥匙收进唯一一个造币厂函数里** ，其余地方一把都不发。

Brand 的真正用法不是让你在调用处到处 `as`，而是—— **把 `as` 收拢到唯一一个"造币厂"函数里，其他任何地方都不许 as** ：

[Brand.ts](./Brand.ts)

```typescript
// 造一把只在这个模块里存在的烙铁，不导出、不运行、编译后消失。
declare const brand: unique symbol

type Brand<T, TBrand> = T & { [brand]: TBrand }

// 带 Password 身份标签的 string 类型（仅编译期存在，运行时仍是裸 string）
type Password = Brand<string, "Password">

function f(password: Password) {
  void password
}

// @ts-expect-error 普通字符串，没有配被烙印，拒绝接受
f("xxxx")
f("xxxx" as Password) // 类型断言，盖上 Password 印记的 string

//*****************************<START>正确用法:不让as散落,收拢到一个函数</START>***************************
function makePassword(password: string) {
  if (password.length < 8) {
    throw new Error("Password Too Short")
  }

  // 盖印：盖上 Password 印记的 string
  return password as Password
}

f(makePassword("xxx"))
//*****************************<END>正确用法:不让as散落,收拢到一个函数</END>*****************************
```

#### Form Validation

校验通过盖印

[02-form-validation](./02-form-validation.test.ts)

```TypeScript
const validateValues = (values: { email: string; password: string }) => {
  if (!values.email.includes("@")) {
    throw new Error("Email invalid")
  }
  if (values.password.length < 8) {
    throw new Error("Password not long enough")
  }

  //   在校验通过处盖印
  return {
    email: values.email as Email,
    password: values.password as Password,
  }
}
```

#### 实体ID

```
  ✅ 编译期：UserId 和 PostId 不能混用
  ✅ 运行时：它们还是普通 string，零开销，能直接比较、序列化、传给 API
```

[03-entity-fetching](./03-entity-fetching.test.ts)

```TypeScript
type UserId = Brand<string, "UserId">

// Branded Type
interface User {
  id: UserId
  name: string
}

// 更加常见的类型
interface User {
  id: string
  name: string
}
```

> 选择：

Brand 是"用类型复杂度换运行时安全"的交易。ID 种类越多、交叉越频繁、传错越致命、项目越长寿，这笔交易越划算。

真实项目通常"核心层 Brand + 边界层 string"分层用, `id: string` 是省心默认，`id: UserId` 是付费保险

```TypeScript
// 领域核心层：用 Brand，守住边界
type UserId = Brand<string, "UserId">
interface User { id: UserId; name: string }

// 与外界对接的边界层（API / DB 反序列化）：用裸 string + 造币厂盖印
function toUser(row: { id: string; name: string }): User {
  return { id: row.id as UserId, name: row.name } // 唯一盖章处
}
```

| **情况**     | **选`id: string`** | **选`id: UserId`（Brand）** |
| ------------ | ------------------ | --------------------------- |
| 项目规模     | 小、原型、脚本     | 中大型、长期维护            |
| ID 种类      | 就一两种           | 一堆同形 ID                 |
| 是否交叉传参 | 几乎不             | 频繁                        |
| 传错代价     | 低（能快速发现）   | 高（事故级）                |
| 生态对接     | 重度依赖 ORM/JSON  | 能自控边界、造币厂集中      |
| 团队         | 小、熟练度不一     | 能守住"as 只在一处"         |

#### Reusable 可复用

Brand 从"烙字段"进化到"烙整个对象":

1. `Brand<string, "X">`——给**原始类型**烙印。
2. `Valid<T> = Brand<T, "Valid">` 玩的是给**整个对象**烙印

[04-reusable-valid-brand](./04-reusable-valid-brand.test.ts)

```typescript
type Valid<T> = Brand<T, "Valid">

interface PasswordValues {
  password: string
  confirmPassword: string
}

const validatePassword = (values: PasswordValues) => {
  if (values.password !== values.confirmPassword) {
    throw new Error("Passwords do not match")
  }

  return values as Valid<PasswordValues>
}
```

#### 多个烙印协作

多门多印合流

**想调用 `performConversion`，必须同时拿着"授权印"和"转换印"，缺一个都进不来。** 这就是 `&` 交叉类型思路在"多参数"上的展开——不是给一个对象烙多个印，而是给**两个不同的东西各烙各的印，在函数签名处汇合**

[05-currency-conversion](./05-currency-conversion.test.ts)

```TypeScript
performConversion(user: AuthorizedUser, to: string, amount: ConvertedAmount)
//                      ↑ 门1：用户得授权（授权印）           ↑ 门2：金额得转换(转换印)
```

注意 `ensureUserCanConvert(user, convertedAmount)` 在正解里传的是 `convertedAmount` 而不是原始 `amount`——因为授权的判断依据是"转换后的金额有没有超限额"，不是原始金额。这题悄悄在教你：`Brand` 之间还能有数据流依赖——先转换出 `ConvertedAmount`，再拿这个已转换的值去授权，两道流水线不是完全平行的，前一道的产物是后一道的输入

```TypeScript
// Conversion：转换, Conversion Rate “转化率/转换率
const getConversionRateFromApi = async (
  amount: number,
  from: string,
  to: string,
) => {
  // 收拢，从业务角度说，从这里才能获得ConvertAmount。数据流
  return Promise.resolve((amount * 0.82) as ConvertedAmount)
}
```

#### 索引签名的 key 类型可以是 Brand

```typescript
db[postId]  → 命中 [id: PostId] 槽 → Post
db[userId]  → 命中 [id: UserId] 槽 → User
db[postId] = user  → 槽要 Post，给了 User → 拦
```

[06-index-signatures](./06-index-signatures.test.ts)

```typescript
const db: Record<UserId, User> & Record<PostId, Post> = {}
const db: { [userId: UserId]: User; [postId: PostId]: Post } = {}
```

## 目录

- [x] Advanced Workshop Welcome
- [x] What is a Branded Type?
- [x] Form Validation with Branded Types
- [x] Using Branded Types as Entity Id's
- [x] Creating Reusable Validity Checks with Branded Types and Type Helpers
- [x] Creating Validation Boundaries with Branded Types
- [x] Using Index Signatures with Branded Types
