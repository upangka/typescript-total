# Advanced Generics

## 核心

### Generics with Conditional Types

[17-you-say-goodbye-i-say-hello.test.ts](./17-you-say-goodbye-i-say-hello.test.ts)

```TypeScript
// 第一种
function youSayGoodbyeISayHello<T extends "hello" | "goodbye">(greeting: T) {
  return (greeting === "goodbye" ? "hello" : "goodbye") as T extends "hello"
    ? "goodbye"
    : "hello"
}

// 第二种
type Greeting<T> = T extends "hello" ? "goodbye" : "hello"
function youSayGoodbyeISayHello<T extends "hello" | "goodbye">(greeting: T) {
  return (greeting === "goodbye" ? "hello" : "goodbye") as Greeting<T>
}
```

## 目录

- [x] Generics with Conditional Types
- [x] Fixing Errors in Generic Functions
- [x] Generic Function Currying
- [x] Generic Interfaces with Functions
- [x] Spotting Useless Generics
- [x] Spotting Missing Generics
- [x] How tRPC Handles Inheritable Generics
- [x] Refactoring Generics for a Cleaner API
- [x] The Partial Inference Problem
