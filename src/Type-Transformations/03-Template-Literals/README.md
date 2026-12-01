# Template Literals

## 核心

| 内容                                                                     | 代码                                                                                         | 重要程度 |
| :----------------------------------------------------------------------- | :------------------------------------------------------------------------------------------- | -------- |
| ✅️Only Allow Specified String Patterns                                   | [14-template-literal-with-string.test.ts](./14-template-literal-with-string.test.ts)         | 3        |
| ✅️Extract Union Strings Matching a Pattern                               | [15-extract-with-template-literals.test.ts](./15-extract-with-template-literals.test.ts)     | 5        |
| ✅️Create a Union of Strings with All Possible Permutations of Two Unions | [16-unions-in-template-literals.test.ts](./16-unions-in-template-literals.test.ts)           | 1        |
| ✅️Splitting A String into a Tuple                                        | [17-splitting-strings.test.ts](./17-splitting-strings.test.ts)                               | 5        |
| ✅️Create an Object Whose Keys Are Derived From a Union                   | [18-template-literals-in-object-keys.test.ts](./18-template-literals-in-object-keys.test.ts) | 5        |
| ✅️Transform String Literals To Uppercase                                 | [19-uppercase-object.test.ts](./19-uppercase-object.test.ts)                                 | 2        |
| ✅️Template Literals in Mattermost                                        |                                                                                              |          |

### 🔥Splitting切分字符串字面量为元组

在类型层递归搭元组 [17-splitting-strings.test.ts](./17-splitting-strings.test.ts)

```TypeScript
type Path = "Users/John/Documents/notes.txt";

type SplitPath<S extends string> =
  S extends `${infer Head}/${infer Tail}`
    ? [Head, ...SplitPath<Tail>]
    : [S];

type tests = [
  Expect<Equal<SplitPath<Path>, ["Users", "John", "Documents", "notes.txt"]>>,
];
```

```
1. S extends `${infer Head}/${infer Tail}`：模板字面量类型里做模式匹配。
infer Head 抓第一个 / 之前那段，infer Tail 抓之后那段。只要字符串里还有 /，这个 extends 就命中。

2. 命中分支 [Head, ...SplitPath<Tail>]：把 Head 放元组头，剩下的 Tail 递归再劈。
元组也用展开运算符 ... 拼接。在类型层递归搭元组。

3. 落底分支 : [S]：字符串里再没有 / 了（走到最后一段 notes.txt），就把整段包成单元素元组收尾。
这是递归的终止条件，少了它递归停不下来。
```

字符串劈成元组，固定套路就是「模板字面量 `${infer Head}${Sep}${infer Tail}` 做模式匹配 + 命中就 `[Head, ...递归 Tail]` + 落底 `[S]` 终止」

```
SplitPath<"Users/John/Documents/notes.txt">
  Head="Users"  Tail="John/Documents/notes.txt"
→ ["Users", ...SplitPath<"John/Documents/notes.txt">]
→ ["Users", "John", ...SplitPath<"Documents/notes.txt">]
→ ["Users", "John", "Documents", ...SplitPath<"notes.txt">]
  "notes.txt" 里没 / 了 → 走 : [S] → ["notes.txt"]
→ ["Users", "John", "Documents", "notes.txt"]  ✅
```

## 目录

- [x] Only Allow Specified String Patterns
- [x] Extract Union Strings Matching a Pattern
- [x] Create a Union of Strings with All Possible Permutations of Two Unions
- [x] Splitting A String into a Tuple
- [x] Create an Object Whose Keys Are Derived From a Union
- [x] Transform String Literals To Uppercase
- [x] Template Literals in Mattermost
