# Challenges

捕获值的类型，当个T一次捕获全部

## 核心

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

## 目录

- [x] Make An Infinite Scroll Function Generic with Correct Type Inference
- [x] Create a Function with a Dynamic Number of Arguments
- [x] Create a Pick Function
- [x] Create a Form Validation Library
- [ ] Improve a Fetch Function to Handle Missing Type Arguments
- [ ] Typing a Function Composition with Overloads and Generics
- [ ] Dynamically Typing Arguments
