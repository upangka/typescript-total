# Typescript Classes

## 核心

1. `class`声明定义属性，带默认值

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

2. 声明方法

社区共识：原型方法（`move2`）是默认，箭头字段（`move1`）只在“要被当回调传出去”时才用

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

### 箭头函数与function的区别

```TypeScript
const n = new CanvasNode();

n.move2(1, 2);        // ✅ this 是 n（点号前是 n）
const fn = n.move2;   // 把方法“摘出来”
fn(1, 2);             // ❌ this 丢了：严格模式下 undefined，直接崩

/**------------------------------------------------------*/

const fn = n.move1;   // 摘出来
fn(1, 2);             // ✅ 照常工作，this 锁死
```

## 目录

- [x] Classes in TypeScript
- [x] Implement Class Methods in TypeScript
- [ ] Creating Constructors for Classes in TypeScript
- [ ] Getter Methods in TypeScript
- [ ] Public and Private Properties in TypeScript
- [ ] Setter Methods in TypeScript
- [ ] Extending Classes in TypeScript
- [ ] Overriding Methods in TypeScript
- [ ] Ensure a Class Adheres to a Contract
- [ ] Using `this` in Functions and Objects
