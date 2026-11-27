# Globals

1. [declare-global](../../01-TypeScript-Pro-Essentials/11-Modules-Scripts-and-Declaration-Files/README.md#declare-global)
2. [node process](../../01-TypeScript-Pro-Essentials/12-Types-You-Dont-Control/README.md#node-processenv设置变量)
3. [window](../../01-TypeScript-Pro-Essentials/12-Types-You-Dont-Control/README.md#修改global-scope)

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

### 为全局接口就近放置类型

`Colocating Types for Global Interfaces`（为全局接口就近放置类型），核心就一个词——colocate（就近放置 / 同居）：

> 让"全局类型的声明"跟"真正使用/实现它的代码"待在同一个文件里，而不是全宇宙的全局类型都挤在一个中央 .d.ts 大文件里。

```
src/
  types/
    globals.d.ts   ← 所有全局补丁堆这儿：Window、ProcessEnv、NodeJS…
  auth/
    login.ts       ← 用了 window.__AUTH_TOKEN__
  config/
    env.ts         ← 用了 process.env.MY_APP_URL
```

**毛病** ：`login.ts` 里用到的 `window.__AUTH_TOKEN__`，它的类型声明却远在天边的 `globals.d.ts`。哪天你删了 `login.ts`，那个全局声明没人敢删（怕别处用）；想改个字段名，得跨文件两头找。**声明和使用分离，就产生了"谁在用、谁该负责"的失联。**

Colocate 的解法—— **把声明挪到用它的文件旁边** ：

```
src/
  auth/
    login.ts       ← window.__AUTH_TOKEN__ 的 declare global 就写在这个文件里
  config/
    env.ts         ← process.env.MY_APP_URL 的声明就写在 env.ts 里
```

#### 👍实战👍

[10-1-event-dispatcher](./10-1-event-dispatcher.test.ts)

```typescript
declare global {
  interface DispatchableEvent {
    LOG_IN: {
      username: string
      password: string
    }
  }
  type UnionOfDispatchableEvents = {
    [K in keyof DispatchableEvent]: {
      type: K
    } & DispatchableEvent[K]
  }[keyof DispatchableEvent]
}
```

[10-2-event-dispatcher.test.ts](./10-2-event-dispatcher.test.ts)

```typescript
declare global {
  interface DispatchableEvent {
    LOG_OUT: {}
    UPDATE_USERNAME: {
      username: string
    }
  }
}
```

---

```
problem.1 的 declare global:  interface DispatchableEvent { LOG_IN; LOG_OUT }
problem.2 的 declare global:  interface DispatchableEvent { LOG_OUT; UPDATE_USERNAME }
                                        ↓ interface 合并（跨文件）
全局生效的 DispatchableEvent: { LOG_IN; LOG_OUT; UPDATE_USERNAME }
                                        ↓ 魔法类型计算
UnionOfDispatchableEvents = LOG_IN 分支 | LOG_OUT 分支 | UPDATE_USERNAME 分支
```

##### 优秀的mapped types

`UnionOfDispatchableEvents`又是Mapped Types的优秀的案例,

**新添加的inerface进行合并+mapped types进行动态计算+Index Access索引取值**

第一步——映射类型，把接口的每个键变成一个对象形状：

```TypeScript
{
  LOG_IN: { type: "LOG_IN" } & { username: string; password: string }
}
// 即 { LOG_IN: { type: "LOG_IN"; username: string; password: string } }
```

第二步——`[keyof DispatchableEvent]` 索引取值，把对象所有 value 抽成联合：

```TypeScript
{ type: "LOG_IN"; username: string; password: string }
// 将来接口里加了 LOG_OUT、UPDATE_USERNAME，会自动变成：
// | { type: "LOG_IN"; username: string; password: string }
// | { type: "LOG_OUT" }
// | { type: "UPDATE_USERNAME"; username: string }
```

## 目录

- [x] TypeScript's Global Scope
- [x] Add Functionality to Existing Global Interfaces
- [x] Add Types to Properties of Global Namespaced Interfaces
- [x] Colocating Types for Global Interfaces
