# Type Predicates and Assertion Functions

[类型谓词type-predicate](../../01-TypeScript-Pro-Essentials/15-The-Utils-Folder/README.md#类型谓词type-predicate)

## 核心

### 基础快速回顾

1. 类型谓词(`type predicate`)[12-type-predicates-with-filter](./12-type-predicates-with-filter.test.ts)

```typescript
const filteredValues = values.filter((value): value is string => Boolean(value))
```

2. 断言函数(`Assertion Functions`) [13-assertion-functions](./13-assertion-functions.test.ts)

```typescript
function assertUserIsAdmin(
  user: NormalUser | AdminUser,
): asserts user is AdminUser {
  if (user.role !== "admin") {
    throw new Error("Not an admin user")
  }
}
```

#### 断言函数使用`function`

断言函数推荐使用function的形式，不要使用箭头函数，避免让人迷惑的错误 [14-typescripts-worst-error.test](./14-typescripts-worst-error.test.ts)

```typescript
// ❌️断言函数要使用function，使用箭头函数会报错
const assertUserIsAdmin = (
  user: NormalUser | AdminUser,
): asserts user is AdminUser => {
  if (user.role !== "admin") {
    throw new Error("Not an admin user")
  }
}

// 断言之后类型没有收窄，❌️
// (parameter) user: NormalUser | AdminUser
assertUserIsAdmin(user)
void user
```

### ✅️类型谓词与泛型结合

从 `isDivElement`/`isBodyElement` 这个注入点被填实，沿着 `isNode` 产出、`transform` 消费两端流过 `filter→map` 整条链；

```TypeScript
declare global {
  function isDivElement(node: unknown): node is HTMLDivElement
  function isBodyElement(node: unknown): node is HTMLBodyElement
}

globalThis.isDivElement = (node) => node instanceof HTMLDivElement
globalThis.isBodyElement = (node) => node instanceof HTMLBodyElement

interface DOMNodeExtractorConfig<T, Result> {
  isNode: (node: unknown) => node is T   // ① T 是"产出"——识别并认定某个 node 是 T
  transform: (node: T) => Result          // ② T 是"消费"——接收一个已被认定的 T
}

// 高阶函数+类型谓词+泛型
const createDOMNodeExtractor = <T, TResult>(
  config: DOMNodeExtractorConfig<T, TResult>,
) => {
  return (nodes: unknown[]): TResult[] => {
    return nodes.filter(config.isNode).map(config.transform)
  }
}

const extractDivs = createDOMNodeExtractor({
  isNode: isDivElement,
  transform: (div) => {
    type test1 = Expect<Equal<typeof div, HTMLDivElement>>
    return div.innerText
  },
})

const divs = extractDivs([document.createElement("div")])
```

```TypeScript
isDivElement 传入
   │  (node is HTMLDivElement 对上 node is T)
   ▼
T = HTMLDivElement  ←──── 注入点：调用方实参决定 T
   │
   ├──► isNode 产出：filter → HTMLDivElement[]
   │
   └──► transform 消费：(div: HTMLDivElement) => string
                          │
                          ▼
              map → string[]  (TResult[])
```

### 收拢Branded Type

之前通过`as`进行断言 [01-Branded-Types/04-reusable-valid-brand](../01-Branded-Types/04-reusable-valid-brand.test.ts)

```TypeScript
const validatePassword = (values: PasswordValues) => {
  if (values.password !== values.confirmPassword) {
    throw new Error("Passwords do not match")
  }

  return values as Valid<PasswordValues>
}
```

[16-brands-and-type-predicates](./16-brands-and-type-predicates.test.ts)

```TypeScript
// 通过Type Predicate来收窄Brand Type
function isValidPassword(
  values: PasswordValues,
): values is Valid<PasswordValues> {
  if (values.password !== values.confirmPassword) {
    return false
  }
  return true
}
```

[17-brands-and-assertion-functions](./17-brands-and-assertion-functions.test.ts)

```TypeScript
function assertIsValidPassword(
  values: PasswordValues,
): asserts values is Valid<PasswordValues> {
  if (values.password !== values.confirmPassword) {
    throw new Error("Password is invalid")
  }
}
```

## 目录

- [x] Filtering with Type Predicates
- [x] Checking Types with Assertion Functions
- [x] Avoiding TypeScript's Most Confusing Error
- [x] Combining Type Predicates with Generics
- [x] Combining Brands and Type Predicates
- [x] Combining Brands with Assertion Functions

| **小节**                                         | **解决的问题**                             | **核心武器**              |
| ------------------------------------------------ | ------------------------------------------ | ------------------------- |
| **1. Filtering with Type Predicates**            | 数组里混了多种类型，`filter`之后类型没收窄 | `x is T`类型谓词          |
| **2. Checking Types with Assertion Functions**   | 与其返回 boolean，不如"检查不过就直接抛错" | `asserts x is T`          |
| **3. Avoiding TS's Most Confusing Error**        | 断言函数处理成function而不是const箭头函数  | 理解收窄的作用域边界      |
| **4. Combining Type Predicates with Generics**   | 谓词函数再通用一点，能收窄成任意目标类型   | `x is T`+ 泛型`<T>`       |
| **5. Combining Brands and Type Predicates**      | 造币厂升级：用谓词代替`as`盖印             | `x is Brand<...>`         |
| **6. Combining Brands with Assertion Functions** | 造币厂再升级：断言版盖印                   | `asserts x is Brand<...>` |
