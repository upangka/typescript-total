# Globals

[declare-global](../../01-TypeScript-Pro-Essentials/11-Modules-Scripts-and-Declaration-Files/README.md#declare-global)

## 核心

### 全局属性和函数

`declare global` 块里，只有 `var` 会真正挂到 `globalThis` 上成为全局属性；`let/const` 声明的只会进入全局词法环境、不挂在 `globalThis` 上

[07-add-function-to-global-scope](./07-add-function-to-global-scope.test.ts)

```typescript
declare global {
  function myFuncX(): boolean
  var myVar: number
}

// 实现: 只有 var 会真正挂到 globalThis 上成为全局属性
globalThis.myFuncX = () => true
globalThis.myVar = 1

// 能够直接访问
myFuncX()
void myVar
```

#### `globalThis`

| **运行环境** | **全局对象叫什么**                                                |
| ------------ | ----------------------------------------------------------------- |
| 浏览器       | `window`（也兼着`self`、`frames`）                                |
| Node.js      | `global`                                                          |
| Web Worker   | `self`                                                            |
| 老 IE        | 没有统一名字，得用奇技淫巧（`var g = Function('return this')()`） |

以前想在浏览器和 Node 都能跑的库代码，想拿到全局对象，得这么凑

```JavaScript
const theGlobal =
  typeof window !== 'undefined' ? window :
  typeof global !== 'undefined' ? global :
  typeof self !== 'undefined' ? self :
  /* 求求你别再套了 */ {};
```

`globalThis` 就是 ES2020（2020 年）给这个烂摊子盖棺定论的标准答案：不管你在哪个环境，`globalThis` 永远指向那个顶层全局对象

## 目录

- [x] TypeScript's Global Scope
- [ ] Add Functionality to Existing Global Interfaces
- [ ] Add Types to Properties of Global Namespaced Interfaces
- [ ] Colocating Types for Global Interfaces
