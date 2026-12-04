# Function Overloads

不同入参形态对应不同**返回类型**:

1. 当需要返回不同的类型的时候，多个函数签名（Function overloads）就是最好的选择
2. 默认值不参与类型推断

重载的匹配规则就一条：从上往下，谁先接住算谁的，后面的直接不看。

## 核心

| 内容                                           | 代码                                                                                                                                   | 等级       |
| :--------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| ✅️What is a Function Overload?                 | [21-what-is-a-function-overload.test.ts](./21-what-is-a-function-overload.test.ts)                                                     | 3          |
| ✅️Function Overloads vs. Conditional Types     | [22-function-overloads-vs-conditional-types.test.ts](./22-function-overloads-vs-conditional-types.test.ts)                             | 3          |
| ✅️Debugging Overloaded Functions               | [23-function-overload-implementation.test.ts](./23-function-overload-implementation.test.ts)                                           | 5          |
| ✅️Function Overloads vs. Union Types           | [24-function-overloads-vs-union-types.test.ts](./24-function-overloads-vs-union-types.test.ts)                                         | 3          |
| ✅️Generics in Function Overloads               | [25-generics-in-function-overloads.test.ts](./25-generics-in-function-overloads.test.ts)                                               | 3          |
| ✅️Solving an Inference Mystery                 | [26-document.querySelector-example.test.ts](./26-document.querySelector-example.test.ts)                                               | 5          |
| ✅️Use Function Overloads to Infer Initial Data | [27-use-data-hook.test.ts](./27-use-data-hook.test.ts) <br /> [27.1-live-data-simulation.test.ts](./27.1-live-data-simulation.test.ts) | 10夯爆💥了 |
| ✅️The "Instantiated with Subtype" Error        | [28-could-be-instantiated-with-subtype-of.test.ts](./28-could-be-instantiated-with-subtype-of.test.ts)                                 | 5          |

### Functions Overload vs Union

[24-function-overloads-vs-union-types.test.ts](./24-function-overloads-vs-union-types.test.ts)

判断标准:

- **返回值只由泛型 `R` 决定、入参形态就两三种、分派逻辑简单** → union 版够用，别写一堆签名折磨自己。
- **想让「传函数」和「传对象」返回不同类型** ，或者 **入参形态多、差异大** ，或者**就想要 IDE 把调法一条条列清楚** → overload 版。

`overload` 真正不可替代的场景是「不同入参形态对应不同返回类型」

```TypeScript
// union types
type GeneratorType<R> =
  | (() => R)
  | {
      run: () => R
    }
function runGenerator<R>(generator: GeneratorType<R>) {
  if (typeof generator === "function") {
    return generator()
  }
  return generator.run()
}

// Function overloads
function runGenerator<R>(generator: () => R): R
function runGenerator<R>(generator: { run: () => R }): R
function runGenerator<R>(generator: GeneratorType<R>) {
  if (typeof generator === "function") {
    return generator()
  }
  return generator.run()
}
```

### querySelectors

看`lib.dom.d.ts`分析接口重载方法：源码诊断和掌控力

[26-document.queryselctor-example.test.ts](./26-document.queryselctor-example.test.ts)

```typescript
"div"  ──────► 1️⃣ HTML 重载 ──────► HTMLDivElement | null
"a"    ──────► 1️⃣ HTML 重载 ──────► HTMLAnchorElement | null
"div.foo" + HTMLDivElement
       ──────► 3️⃣ 兜底泛型 ──────► HTMLDivElement | null
```

```TypeScript
/**
lib.dom.d.ts interface下的方法重载

 interface xxx{
    // 1️⃣
    querySelector<K extends keyof HTMLElementTagNameMap>(selectors: K): HTMLElementTagNameMap[K] | null;
    // 2️⃣
    querySelector<K extends keyof SVGElementTagNameMap>(selectors: K): SVGElementTagNameMap[K] | null;
    // 3️⃣
    querySelector<E extends Element = Element>(selectors: string): E | null;
 }
 */

const divElement = document.querySelector("div") // 匹配 1️⃣
const anchorElement = document.querySelector("a") // 匹配 1️⃣
const divElement2 = document.querySelector<HTMLDivElement>("div.foo") // 匹配 3️⃣
```

### 🔥useData

这里的**返回值类型不同** 一个要求是`T` 一个是`T | undefined`，而函数重载正是解决这个问题的良方

[27-use-data-hook.test.ts](./27-use-data-hook.test.ts)

```TypeScript
type FetchDataFunc<TData> = () => Promise<TData>
function useData<T>(params: { fetchData: FetchDataFunc<T> }): {
  getData: () => T | undefined // 这里返回值不同
}
function useData<T>(params: { fetchData: FetchDataFunc<T>; initialData: T }): {
  getData: () => T	// 这里返回值不同
}
function useData<T>(params: { fetchData: FetchDataFunc<T>; initialData?: T }): {
  getData: () => T | undefined
} {
  let data = params.initialData

  params.fetchData().then((d) => {
    data = d
  })

  return {
    // () => data 是个「活」的读取器，不是快照
    getData: () => data,
  }
}
```

#### 确定性

[27.1-live-data-simulation.ts](./27.1-live-data-simulation.ts)

确定性/引用透明视角：getData **不是** 「纯」的: `getData`返回值会随时间变：

```TypeScript
function f(data = 10) {
  let interval: ReturnType<typeof setInterval> | null
  const intervalFn = () => {
    if (interval) {
      return
    }
    interval = setInterval(() => {
      data++
    }, 1000)
  }

  intervalFn()
  return {
    getData: () => data,
    cancel() {
      if (interval) {
        clearInterval(interval)
        console.log("interval取消成功")
        interval = null
        return
      }
      console.log("没有interval")
    },
    resume: intervalFn,
  }
}
const obj = f(7)
// 多次、跨时间观察
console.log(obj.getData())           // 立刻：7
setTimeout(() => console.log(obj.getData()), 1000)  // 1秒后：8
setTimeout(() => console.log(obj.getData()), 2000)  // 2秒后：9
setTimeout(() => console.log(obj.getData()), 3000)  // 3秒后：10
```

### ✅️默认值不参与类型推断

有问题的代码如下：由于默认值“a”不参与类型推断，key还是联合类型`"a" | "b" | "c"`,导致返回值类型`1 | 2| 3`

[28-could-be-instantiated-with-subtype-of.test.ts](./28-could-be-instantiated-with-subtype-of.test.ts)

```TypeScript
const obj = {a: 1,b: 2,c: 3} as const
type ObjKey = keyof typeof obj

// 参数的默认值，不参与泛型推断 默认值 = "a" 只管运行时，不管类型推断
// const getObjValue = <TKey extends ObjKey>(key: TKey = "a") => {
//   return obj[key]
// }
// const oneByDefault: 1 | 2 | 3
// const oneByDefault = getObjValue()

function getObjValue(): (typeof obj)["a"]
function getObjValue<T extends keyof typeof obj>(key: T): (typeof obj)[T]
function getObjValue<T extends keyof typeof obj>(key?: T) {
  return key === undefined ? obj["a"] : obj[key]
}
```

## 目录

- [x] What is a Function Overload?
- [x] Function Overloads vs. Conditional Types
- [x] Debugging Overloaded Functions
- [x] Function Overloads vs. Union Types
- [x] Generics in Function Overloads
- [x] Solving an Inference Mystery
- [x] Use Function Overloads to Infer Initial Data
- [x] The "Instantiated with Subtype" Error
