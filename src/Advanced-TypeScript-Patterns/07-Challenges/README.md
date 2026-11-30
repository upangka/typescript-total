# Challenges

## 核心

### Global对象上添加动态属性

运行时往全局塞东西立刻反应两件事：

1. `Object.assign` 管运行时，
2. `declare global { interface X }`

管编译期，俩得手动对齐

[31-merge-dynamic-object-with-global.test.ts](./31-merge-dynamic-object-with-global.test.ts)

```typescript
// 管运行时
Object.assign(window, addAllOfThisToWindow)

// 管编译类型
declare global {
  type TStuffToAdd = typeof addAllOfThisToWindow
  interface Window extends TStuffToAdd {}
}
```

#### `Object.assign`

```JavaScript
Object.assign(window, {
  // 属性
  APP_NAME: "MyApp",
  APP_VERSION: "1.0.0",
  DEBUG: true,

  // 方法
  log(msg) {
    console.log(`[${this.APP_NAME}] ${msg}`)
  },

  getTimestamp() {
    return new Date().toISOString()
  },

  // 工具函数
  utils: {
    formatDate(date) {
      return date.toLocaleDateString()
    },
  },
})

// 使用（可以直接访问，因为 window 是全局对象）
APP_NAME // 'MyApp'
log("hello") // [MyApp] hello
getTimestamp()
utils.formatDate(new Date())
```

## 目录

- [x] Merge Dynamic Objects with Global Objects
- [ ] Narrowing with an Array
- [ ] Create a Type-Safe Request Handler with Zod and Express
- [ ] Building a Dynamic Reducer
- [ ] Custom JSX Elements
