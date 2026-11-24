# Types You Don't Control

## 核心

### lib

lib 告诉 TS「当前运行环境提供了哪些全局 API 的类型定义」。

| **选项** | **管什么**                                                        |
| -------- | ----------------------------------------------------------------- |
| `target` | 编译**产物**的 JS 版本（把`?.`、`const`这些新语法降级到哪个年代） |
| `lib`    | 编译时**认为运行环境有哪些全局 API 的类型**                       |

target 一抬，lib 自动跟着升。现代项目基本都这么干。[172-lib-d-ts.problem/tsconfig.json](./172-lib-d-ts.problem/tsconfig.json)

```JSON
{
  "compilerOptions": {
    "target": "ES2022"   // 自动带上对应的 lib
  }
}
```

会有`lib.es2021.string.d.ts`

## 目录

- [x] Configuring the lib Compiler Option
- [ ] DOM Typing Configuration in TypeScript
- [ ] Update DOM Typing to Include Iterable
- [ ] Modifying TypeScript Global Scope
- [ ] Adding Type Definitions for External Libraries
- [ ] Integrating TypeScript with Node
- [ ] Modifying process.env Typing in TypeScript
- [ ] Types that Ship With Libraries
- [ ] Declaring Module Types in TypeScript
- [ ] Importing and Typing Non-Code Files in TypeScript
- [ ] TSConfig Options and Declaration Files
- [ ] Should You Use Declaration Files to Store Your Types?
