# Typescript Classes

## 核心

1. `class`声明定义，带默认值

```TypeScript
class CanvasNode {
  readonly x: number = 0
  readonly y: number = 0
}

// 等价
class CanvasNode {
  readonly x: number
  readonly y: number

  constructor() {
    this.x = 0
    this.y = 0
  }
}
```

## 目录

- [x] Classes in TypeScript
- [ ] Implement Class Methods in TypeScript
- [ ] Creating Constructors for Classes in TypeScript
- [ ] Getter Methods in TypeScript
- [ ] Public and Private Properties in TypeScript
- [ ] Setter Methods in TypeScript
- [ ] Extending Classes in TypeScript
- [ ] Overriding Methods in TypeScript
- [ ] Ensure a Class Adheres to a Contract
- [ ] Using `this` in Functions and Objects
