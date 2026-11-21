- [ ] Unions and Narrowing

**TS 有「类型层」和「值层」两套平行宇宙**

1. Literal types

**模板字面量类型** （Template Literal Types），TS 4.1 引入。`${}` 里只能放类型，不能放值,遇到联合类型会**自动做笛卡尔积展开**

Literal type与宽类型`(string & {})` `string & {}` = 「仍然是 string，但骗过类型缩减，让前面的字面量不被吞掉」。它的唯一作用就是保留 IDE 自动补全，运行时和普通 string 毫无区别

2. Type Narrowing

`typeof`+ `if statement`收窄类型

- [x] Handling Null Values in TypeScript
- [x] Diving Deeper into Unions and Assignability
- [x] Restricting Function Parameters
- [x] Literal Type Assignability
- [x] Combining Union Types in TypeScript
- [x] How Big Can a Union Be?
- [x] Resolving Literal Types to Wider Types
- [ ] Narrowing Unions with `typeof`
- [ ] Conditional Narrowing in TypeScript
- [ ] Narrowing with Boolean Won't Work
- [ ] Gotchas When Narrowing a Map in TypeScript
- [ ] Narrowing by Throwing Errors
- [ ] Narrowing with `in` Statements
- [ ] Introducing the Unknown Type in TypeScript
- [ ] Dealing with Unknown Errors in TypeScript
- [ ] Narrowing Unknown in a Large Conditional Statement
- [ ] Introducing the `never` Type in TypeScript
- [ ] Solving the Never Type in TypeScript
- [ ] Narrowing Return Types with TypeScript
- [ ] Narrowing in Different Scopes
- [ ] Reusable Type Guards
- [ ] Handling Separate But Related Types
- [ ] Destructuring a Discriminated Union in TypeScript
- [ ] Narrowing a Discriminated Union with a Switch
- [ ] The switch (true) Pattern in TypeScript
- [ ] Refining Types with Discriminated Unions of Tuples
- [ ] Discriminated Booleans
- [ ] Adding Defaults to a Discriminated Union
- [ ] Should You Provide Function Return Types?
