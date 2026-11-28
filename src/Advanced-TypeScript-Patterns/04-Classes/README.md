# Classes

[01-TypeScript-Pro-Essentials/06-Typescript-Classes](../../01-TypeScript-Pro-Essentials/06-Typescript-Classes/README.md)

## 核心

### Class基础

[17.8-classes-as-types-and-value](./17.8-classes-as-types-and-value.test.ts)

```
class CustomError extends Error {
  constructor(message: string, public code: number) { ... }
  //                           ↑ 参数属性：自动变成实例的 code: number
}
```

```typescript
class CustomError extends Error {
  constructor(
    message: string,
    public code: number,
  ) {
    super(message)
    this.name = "CustomError"
  }
}
```

## 目录

- [x] Classes as Types and Values
- [ ] Dive into Classes with Type Predicates
- [ ] Assertion Functions and Classes
- [ ] Class Implementation Following the Builder Pattern
- [ ] TRPC's Creator on the Builder Pattern
- [ ] Create a Type Safe Map with the Builder Pattern
- [ ] Debugging the Builder Pattern
- [ ] Building Chainable Middleware with the Builder Pattern
- [ ] Subclassing in Zod

| **小节**                                                  | **解决什么**                                       | **跟前面的连接** |
| --------------------------------------------------------- | -------------------------------------------------- | ---------------- |
| **1. Classes as Types and Values**                        | class 同时是"类型"和"值"——这个双重身份是整章的命门 | 全新地基         |
| **2. Dive into Classes with Type Predicates**             | 用谓词判断`x instanceof Foo`收窄                   | 接上章`is`       |
| **3. Assertion Functions and Classes**                    | 断言版：不是就抛错                                 | 接上章`asserts`  |
| **4. Class Implementation Following the Builder Pattern** | class 方法返回`this`，实现链式调用`.a().b().c()`   | Builder 起点     |
| **5. TRPC's Creator on the Builder Pattern**              | 看 tRPC 作者怎么用 Builder，为什么它比配置对象香   | 工业级案例       |
| **6. Create a Type Safe Map with the Builder Pattern**    | 用 Builder 造一个类型安全的 Map                    | 实战             |
| **7. Debugging the Builder Pattern**                      | Builder 类型推导出错怎么调                         | 排错             |
| **8. Building Chainable Middleware**                      | 链式中间件（`.use().use().use()`类型层层累加）     | Builder 进阶     |
| **9. Subclassing in Zod**                                 | Zod 为什么用 class 继承，子类怎么扩类型            | 源码级收官       |
