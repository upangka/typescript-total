# Toc

- [Essential Types And Notations](./src/01-essential-types-and-annotations/README.md)
- [Integrated Development Environments Superpowers
  ](./src/02-Integrated-Development-Environments-Superpowers/README.md)
- [Union And Narrowing](./src/03-Unions-and-Narrowing/README.md)

# 补充

**TS 有「类型层」和「值层」两套平行宇宙** ：

- **值层** ：`const a = "a"` → 编译后保留，真的会跑
- **类型层** ：`type A = "a"` → 只在编译期存在，用于检查，**编译后彻底消失**
