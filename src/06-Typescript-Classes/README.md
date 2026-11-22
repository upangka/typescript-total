# Typescript Classes

## 核心

### `class`声明定义属性，带默认值

[108-understand-classes.test.ts](./108-understand-classes.test.ts)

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

### 声明方法

社区共识：原型方法（`move2`）是默认，箭头字段（`move1`）只在“要被当回调传出去”时才用

[109-class-methods.ts](./109-class-methods.ts)

```TypeScript
class CanvasNode {
  x: number = 0
  y: number = 0

  move1 = (x: number, y: number) => {
    this.x = x
    this.y = y
  }

  move2(x: number, y: number) {
    this.x = x
    this.y = y
  }
}
```

转换成的Javascript

```JavaScript
"use strict";
class CanvasNode {
    constructor() {
        this.x = 0;
        this.y = 0;
        this.move1 = (x, y) => {
            this.x = x;
            this.y = y;
        };
    }
    move2(x, y) {
        this.x = x;
        this.y = y;
    }
}
```

#### 箭头函数与function的区别

```TypeScript
const n = new CanvasNode();

n.move2(1, 2);        // ✅ this 是 n（点号前是 n）
const fn = n.move2;   // 把方法“摘出来”
fn(1, 2);             // ❌ this 丢了：严格模式下 undefined，直接崩

/**------------------------------------------------------*/

const fn = n.move1;   // 摘出来
fn(1, 2);             // ✅ 照常工作，this 锁死
```

### constructor

TS 要求：类成员必须先在类体里“登记”（声明），构造函数才能赋值. 类型可以不声明，可以自动类型推断出来
[110-receiving-arguments-to-constructor.test.ts](./110-receiving-arguments-to-constructor.test.ts)

```typescript
class CanvasNode {
  //   x: number
  //   y: number
  x
  y
  constructor(opts?: { x: number; y: number }) {
    this.x = opts?.x ?? 0
    this.y = opts?.y ?? 0
  }

  move(x: number, y: number) {
    this.x = x
    this.y = y
  }
}
```

## 目录

- [x] Classes in TypeScript
- [x] Implement Class Methods in TypeScript
- [x] Creating Constructors for Classes in TypeScript
- [ ] Getter Methods in TypeScript
- [ ] Public and Private Properties in TypeScript
- [ ] Setter Methods in TypeScript
- [ ] Extending Classes in TypeScript
- [ ] Overriding Methods in TypeScript
- [ ] Ensure a Class Adheres to a Contract
- [ ] Using `this` in Functions and Objects
