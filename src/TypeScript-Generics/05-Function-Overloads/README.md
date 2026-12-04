# Function Overloads

不同入参形态对应不同返回类型

重载的匹配规则就一条：从上往下，谁先接住算谁的，后面的直接不看。

## 核心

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

## 目录

- [x] What is a Function Overload?
- [x] Function Overloads vs. Conditional Types
- [x] Debugging Overloaded Functions
- [x] Function Overloads vs. Union Types
- [x] Generics in Function Overloads
- [x] Solving an Inference Mystery
- [ ] Use Function Overloads to Infer Initial Data
- [ ] The "Instantiated with Subtype" Error
