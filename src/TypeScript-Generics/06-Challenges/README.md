# Challenges

捕获值的类型，当个T一次捕获全部,

钓整个对象类型，钓键的联合

## 核心

| 内容                                                                   | 代码                                                                                 | 等级<br />(设计思想) |
| :--------------------------------------------------------------------- | :----------------------------------------------------------------------------------- | -------------------- |
| ✅️Make An Infinite Scroll Function Generic with Correct Type Inference | [29-infinite-scroll.test.ts](./29-infinite-scroll.test.ts)                           | 夯爆💥了10           |
| ✅️Create a Function with a Dynamic Number of Arguments                 | [29.2-dynamic-function-arguments.test.ts](./29.2-dynamic-function-arguments.test.ts) | 夯爆💥了10           |
| ✅️Create a Pick Function                                               | [29.5-pick.test.ts](./29.5-pick.test.ts)                                             | 夯爆💥了10           |
| ✅️Create a Form Validation Library                                     | [30-form-validator.test.ts](./30-form-validator.test.ts)                             | 夯爆💥了10           |
| ✅️Improve a Fetch Function to Handle Missing Type Arguments            | [32-data-fetcher-with-warning.test.ts](./32-data-fetcher-with-warning.test.ts)       | 夯爆💥了10           |
| ✅️Typing a Function Composition with Overloads and Generics            | [33-compose.test.ts](./33-compose.test.ts)                                           | 夯爆💥了10           |
| ✅️Dynamically Typing Arguments                                         | [34-internationalization.test.ts](./34-internationalization.test.ts)                 | 夯爆💥了10           |

### 配置驱动工厂

#### 配置驱动概念(扫盲)

带闭包私有状态的「配置驱动工厂」

1. 工厂函数：吃配置，吐接口
2. 闭包内部状态
3. 命令/查询分离(CQS)
4. 异步增量累积

[29.1-config-driver-factory.ts](./29.1-config-driver-factory.ts)

```TypeScript
function createStatefulTable<T>(config: { fetchData: () => Promise<T[]> }) {
  const data: T[] = []

  return {
    scrollCmd: async () => {
      const elements = await config.fetchData()
      data.push(...elements)
    },
    getElementsQuery: () => data,
  }
}
```

#### ✅️make infinite scroll

下钻结构，直接推断数据类型

[29-infinite-scroll.test.ts](./29-infinite-scroll.test.ts)

```typescript
interface Param<TRow> {
  key: keyof TRow
  initialRows?: TRow[]
  fetchRows: () => Promise<TRow[]>
}

// 定义好结构架子，类型推导下钻到结构中
const makeInfiniteScroll = <TRow>(params: Param<TRow>) => {
  const data: TRow[] = params.initialRows || []

  const scroll = async () => {
    const rows = await params.fetchRows()
    data.push(...rows)
  }

  return {
    scroll,
    getRows: () => data,
  }
}
```

### 🔥`...args: T[]`vs `...args: [T]`

**值层（运行时）的 `...args`** ：把传进来的实参 **收集成一个真数组**

**类型层（编译期）的 `...args`** ：出现在元组类型里，是个 **元组展开位置** ——`[string, ...number[]]` 说的是“第一个是 string，后面跟任意多个 number”。

```TypeScript
...args: Events[TEvent][]
...args: Events[TEvent] extends undefined ? [] : [Events[TEvent]]

// 抽象为
...args: T[]    // 开放数组：0 个、1 个、N 个 T，都放行
...args: [T]    // 精确元组：有且仅有 1 个 T，多了少了都报错
...args: T extends undefined ? [] : [T] // 条件元组：T 是 undefined 走 []（0 个），否则走 [T]（恰好 1 个）；0 或 1 二选一，2 个以上仍报错
```

| **写法**                                  | **本质**     | **允许传几个**                              | **不传** | **传 1 个** | **传 2+** |
| ----------------------------------------- | ------------ | ------------------------------------------- | -------- | ----------- | --------- |
| `...args: T[]`                            | 开放数组     | 0 / 1 / 2 … N                               | ✅       | ✅          | ✅        |
| `...args: [T]`                            | 长度 1 元组  | **恰好 1 个**                               | ❌       | ✅          | ❌        |
| `...args: [T?]`                           | 可选元组元素 | 0 或 1 个                                   | ✅       | ✅          | ❌        |
| `...args: []`                             | 空元组       | **恰好 0 个**                               | ✅       | ❌          | ❌        |
| `...args: T extends undefined ? [] : [T]` | 条件元组     | **随 T 变：T 是 undefined→0 个；否则→1 个** | 看 T     | 看 T        | ❌        |

[29.1-args.ts](./29.1-args.ts)

![](./images/args.png)

---

[29-infinite-scroll.test.ts](./29-infinite-scroll.test.ts)

```TypeScript
const sendEvent = <TEvent extends keyof Events>(
  event: TEvent,
  ...args: Events[TEvent] extends undefined
    ? []                          // focus：没有 payload → 第二个参数不允许存在
    : [payload: Events[TEvent]]   // click：有 payload → 必须传一个对应形状的对象
) => {
  // Send the event somewhere!
}
```

### 🔥Pick

[29.5-pick.test.ts](./29.5-pick.test.ts)，内部基于已经捕获的泛型类型，再次进行变换`Pick<T, TKey>`

```TypeScript
const pick = <T, TKey extends keyof T>(obj: T, picked: TKey[]) => {
  return picked.reduce(
    (acc, key) => {
      acc[key] = obj[key]
      return acc
    },
    {} as Pick<T, TKey>, // 告诉编译器「这空壳最终会长成 Pick」
  )
}
```

对比：给**泛型传类型参数 ≠ 把值断言成那个类型**。

```TypeScript
const pick = <T, TKey extends keyof T>(obj: T, picked: TKey[]) => {
  // 这里是声明泛型参数
  return picked.reduce<Pick<T, TKey>>((acc, key) => {
    acc[key] = obj[key]
    return acc
  }, {})
}
```

| **动作**                         | **编译器态度**                                                                         |
| -------------------------------- | -------------------------------------------------------------------------------------- |
| `reduce<Pick>(fn, {})`传类型参数 | 「行，`acc`按 Pick 算。那你这个`{}`得**真的能赋给** Pick 才收」→ 检查`{}`→ 不满足 → 拒 |
| `{} as Pick<T, TKey>`断言        | 「闭嘴，我说了算，这个`{}`你就**当它是** Pick」→ 跳过赋值检查 → 放行                   |

### Form validation

设计思路

```TypeScript
makeFormValidatorFactory(validators)  // 第 1 层：注入「校验规则的字典」
    → (config) =>                     // 第 2 层：给「具体某个表单」配字段→规则
        (values) => errors            // 第 3 层：拿「用户填的值」跑一遍，吐错误
```

调用它长这样，三步走：

```TypeScript
// 第 1 步：定规则库（一次，全局一份）
const createFormValidator = makeFormValidatorFactory({
  required: (v) => v === "" ? "Required" : undefined,
  minLength: (v) => v.length < 5 ? "Minimum length is 5" : undefined,
  email: (v) => !v.includes("@") ? "Invalid email" : undefined,
})

// 第 2 步：用规则库造「某个表单」的校验器（每个表单一份）
const validateUser = createFormValidator({
  id: ["required"],
  username: ["required", "minLength"],
  email: ["required", "email"],
})

// 第 3 步：拿用户填的值跑（每次提交跑一次）
const errors = validateUser({ id: "1", username: "john", email: "Blah" })
```

[30-form-validator.test.ts](./30-form-validator.test.ts) validators 的形状 → 钓出合法 validator 名 → 锁住 config → 钓出 config 的键 → 锁住 values 的键 + 决定 errors 的键**。** 三层泛型一层咬一层

```typescript
const makeFormValidatorFactory =
  <TValidators extends Record<string, (value: any) => string | undefined>>(
    validators: TValidators,
  ) =>
  <TConfig extends Record<string, (keyof TValidators)[]>>(config: TConfig) => {
    // return <TKey extends keyof TConfig>(values: Record<TKey, any>) => {
    return (values: Record<keyof TConfig, any>) => {
      const errors = {} as Record<keyof TConfig, string | undefined>

      for (const key in config) {
        for (const validator of config[key]) {
          const error = validators[validator](values[key])
          if (error) {
            errors[key] = error
            break
          }
        }
      }

      return errors
    }
  }
```

上面的`keyof`太多，下面这一版直接提取key的联合类型

```TypeScript
const makeFormValidatorFactory =
  <TValidatorKeys extends string>(
    validators: Record<TValidatorKeys, (value: string) => string | void>
  ) =>
  <TObjKeys extends string>(
    config: Record<TObjKeys, Array<TValidatorKeys>>
  ) => {
    return (values: Record<TObjKeys, string>) => {
      const errors = {} as Record<TObjKeys, string | undefined>;

      for (const key in config) {
        for (const validator of config[key]) {
          const error = validators[validator](values[key]);
          if (error) {
            errors[key] = error;
            break;
          }
        }
      }

      return errors;
    };
  };
```

#### 普通函数与泛型函数带约束

`Record<keyof TConfig, any>` 里那个 `TConfig` 是从第二层“飘”下来的泛型参数，眼睛一扫就容易把第三层也当泛型。但边界其实只有一条铁律:

> 这一层函数签名自己有没有 `<...>` 类型参数列表。

```TypeScript
<TConfig extends Record<string, (keyof TValidators)[]>>(config: TConfig) => {
  // 注意这里是一个普通函数，只是 TConfig 是从第二层“飘”下来的泛型参数
  return (values: Record<keyof TConfig, any>) => {
```

传值的对比效果

```TypeScript
// 普通函数（非泛型）
// 固定住key
function f1(values: Record<"name" | "city",string>){

}

f1({ name: "Pkmer", city: "深圳" })  // ✅ 必须齐
f1({})
f1({ name: "Pkmer" })               // ❌ 缺 city
f1({ name: "x", city: "y", age: 1 })// ❌ 多 age（对象字面量多余属性检查）

// 泛型函数 + 泛型约束
// 这里只是指定上界
function f2<TKey extends "name" | "city">(values: Record<TKey,string>){

}

f2({})  // ✅ 允许 此时类型f2<never>(values: Record<never, string>)
f2({ name: "Pkmer", city: "深圳" })  // ✅ 齐
f2({ name: "Pkmer" })               // ✅ 允许 city
f2({ name: "x", city: "y", age: 1 })// ❌ 多 age（对象字面量多余属性检查）
```

### 默认类型当warning

小而美的贴心设计, 只是DX体验优化 [32-data-fetcher-with-warning.test.ts](./32-data-fetcher-with-warning.test.ts)

```TypeScript
const fetchData = async <
  TResult = "Tip: You must pass a type argument to fetchData",
>(
  url: string,
): Promise<TResult> => {
  const data = (await fetch(url).then((response) => response.json())) as TResult
  return data
}
```

### 🔥Pipeline

参数类型直接有输入输出之间的关系 [33-compose.test.ts](./33-compose.test.ts)

```TypeScript
// 不同的输入和输出很适合使用Function overloads
type Func<P, R> = (input: P) => R

function compose<T1, T2>(f1: Func<T1, T2>): Func<T1, T2>
function compose<T1, T2, T3>(f1: Func<T1, T2>, f2: Func<T2, T3>): Func<T1, T3>
function compose<T1, T2, T3, T4>(
  f1: Func<T1, T2>,
  f2: Func<T2, T3>,
  f3: Func<T3, T4>,
): Func<T1, T4>
function compose<T1, T2, T3, T4, T5>(
  f1: Func<T1, T2>,
  f2: Func<T2, T3>,
  f3: Func<T3, T4>,
  f4: Func<T4, T5>,
): Func<T1, T5>
function compose(...funcs: Array<(input: any) => any>) {
  return (input: any) => {
    return funcs.reduce<unknown>((acc, fn) => fn(acc), input)
  }
}
```

```TypeScript
/**  hover on compose
function compose<string, number, number, number, string>
      (f1: Func<string, number>,
       f2: Func<number, number>,
       f3: Func<number, number>,
       f4: Func<number, string>): Func<string, string>
*/
const f = compose(parseInt, addOne, addOne, String)
```

> 补充补充

**Pipeline（管道）** 的定义就一句话：**一串函数从左到右串起来，前一个的输出喂给后一个的输入，数据像水流过管道一样一级级过去。**

```TypeScript
// 不用像f(g(x))嵌套调用，直接使用数组的reduce合并归一的形式
return funcs.reduce<unknown>((acc, fn) => fn(acc), input)
```

调 `compose(addOne, addOne, String)`，数据走的是 `4 → 5 → 6 → "6"`， **书写顺序 = 执行顺序 = 阅读顺序** ，全是左到右。这是 pipeline 的标志性长相

函数式那边，`compose` 和 `pipe`/`pipeline` 是一对孪生兄弟， **区别就在一个方向** ：

|                                              | **执行方向** | **书写顺序**     |
| -------------------------------------------- | ------------ | ---------------- |
| **Compose** （数学传统`(f∘g)(x) = f(g(x))`） | **从右到左** | 最右边的函数先跑 |
| **Pipeline / Pipe**                          | **从左到右** | 最左边的函数先跑 |

### 🔥替换

[34-internationalization.test.ts](./34-internationalization.test.ts)

```TypeScript
type GetParamKeys<TTranslation extends string> = TTranslation extends ""
  ? []
  : TTranslation extends `${string}{${infer Param}}${infer Tail}`
    ? [Param, ...GetParamKeys<Tail>]
    : [] // 无参数：一个都不许传

const translate = <T extends Record<string, string>, K extends keyof T>(
  translations: T,
  key: K,
  ...args: GetParamKeys<T[K]> extends [string, ...string[]]
    ? [Record<GetParamKeys<T[K]>[number], any>]
    : []
) => {
  const translation = translations[key]
  const params: any = args[0] || {}

  return translation.replace(/{(\w+)}/g, (_, key) => params[key])
}
```

优化版本:

1. 抽离复杂类型推断
2. 优化条件类型，判断是否可赋值为空元组`extends []`

```TypeScript
type ArgsFor<TTranslation extends string> =
  GetParamKeys<TTranslation> extends []
    ? []
    : [params: Record<GetParamKeys<TTranslation>[number], any>]

const translate = <T extends Record<string, string>, K extends keyof T>(
  translations: T,
  key: K,
  ...args: ArgsFor<T[K]>
) => {
  const translation = translations[key]
  const params: any = args[0] || {}

  return translation.replace(/{(\w+)}/g, (_, key) => params[key])
}
```

#### `replace(match,callback)`

```JavaScript
const params = {
  name: 'Pkmer',
  age: 25,
  city: 'Guilin'
};

const template = '我叫{name}，今年{age}岁，来自{city}。';
const result = template.replace(/{(\w+)}/g, (_, key) => params[key]);

// 我叫Pkmer，今年25岁，来自Guilin。
console.log(result);
```

---

## 目录

- [x] Make An Infinite Scroll Function Generic with Correct Type Inference
- [x] Create a Function with a Dynamic Number of Arguments
- [x] Create a Pick Function
- [x] Create a Form Validation Library
- [x] Improve a Fetch Function to Handle Missing Type Arguments
- [x] Typing a Function Composition with Overloads and Generics
- [x] Dynamically Typing Arguments
