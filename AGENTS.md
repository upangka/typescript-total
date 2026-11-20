# AGENTS.md

本文档面向在本仓库协作的 AI 编码助手与人类贡献者，说明环境约束、工程约定与提交规范。

## 项目定位

Total TypeScript 配套练习仓库。核心目标是**通过类型层与运行层的双重校验掌握 TypeScript 类型系统**，而非产出可发布的应用。

因此：

- 不引入运行时框架（React / Vue 等），除非练习明确要求
- `strict: true` 是练习价值的根基，**任何情况下不得关闭**
- 练习以单文件为主，避免过早抽象

## 环境速查

| 项目       | 值                                         |
| ---------- | ------------------------------------------ |
| 包管理器   | pnpm                                       |
| Node       | ≥ 20                                      |
| TypeScript | ^5.9（只做类型检查，`noEmit`）           |
| 测试       | Vitest 5 + jsdom                           |
| Lint       | ESLint 10（flat config +`defineConfig`） |
| 格式化     | Prettier 3（`semi: false`、单引号）      |
| 分支       | `main`                                   |

### 常用命令

```bash
pnpm install          # 安装依赖
pnpm typecheck        # 类型层判卷（tsc --noEmit）
pnpm test             # 运行层判卷（vitest watch）
pnpm test:run         # 跑一次即退出（CI 用）
pnpm lint             # 代码规范检查
pnpm lint:fix         # 自动修复
pnpm format           # Prettier 全量格式化
pnpm build            # tsc -b 构建检查
```

**验收门槛**：`pnpm typecheck`、`pnpm test:run`、`pnpm lint` 三条全绿。

## 关键约定

### 1. 双重判卷（本项目最重要的一条）

每道练习必须同时通过两层校验：

```ts
import { Expect, Equal } from "@total-typescript/helpers";
import { expect, it } from "vitest";

it("should return the full name", () => {
  const result = concatName("John", "Doe");

  type test = Expect<Equal<typeof result, string>>; // ← 类型层，tsc 判卷
  expect(result).toEqual("John Doe");               // ← 运行层，Vitest 判卷
});
```

- 类型层断言**不会生成任何运行时代码**，只在 `pnpm typecheck` 时生效
- 两者缺一不可：只写 `expect` 会放过类型过宽的问题；只写 `type test` 无法保证运行时正确
- 故意留错是练习的一部分，**不要**为了让 CI 变绿而提前修掉答案

### 2. 文件命名

`vitest.config.ts` 的 `include` 同时接受两套规则：

- `src/**/*{problem,solution,explainer}*.{ts,tsx}` —— 课程约定（`01-problem.ts`）
- `src/**/*.{test,spec}.{ts,tsx}` —— 社区约定（`foo.test.ts`）

文件名不含这些关键词时，Vitest 不会加载该文件。
`01-explainer.tsx` 需要 `lib: ["DOM"]` 与 `include` 中的 `tsx`。

### 3. 路径别名

```jsonc
// tsconfig.json
"paths": { "@/*": ["./src/*"] }
```

- **不写 `baseUrl`**：TypeScript 6.x 已弃用，7.0 移除；不写时 `paths` 默认相对 tsconfig 目录解析
- `paths` 只负责 tsc/IDE 识别，**运行时解析**由 Vite/Vitest 负责（`resolve.tsconfigPaths: true` 或 `vite-tsconfig-paths` 插件）
- 两边配置必须一致，否则会出现“类型通过但跑不起来”

### 4. 严格模式清单

```jsonc
"strict": true,
"noUncheckedIndexedAccess": true,   // 索引访问返回 T | undefined
"exactOptionalPropertyTypes": true, // 区分 undefined 与缺失属性
"noFallthroughCasesInSwitch": true
```

`@total-typescript/ts-reset` 在 `src/reset.d.ts` 中引入，用于修正 `@types/node` 与 `fetch` 的宽泛类型。

### 5. Windows / 换行符

开发机为 Windows，`core.autocrlf` 会把 LF 转成 CRLF。
Git 提示 `LF will be replaced by CRLF` 属于正常现象，不是错误。
如需根治，添加 `.editorconfig` 并在仓库根目录执行 `git add --renormalize .`。

## 提交规范

采用 **Conventional Commits**：

```
<type>(<scope>): <描述>
```

| type         | 用途                                     |
| ------------ | ---------------------------------------- |
| `feat`     | 新功能                                   |
| `fix`      | 修 bug                                   |
| `refactor` | 不改变行为的重构（改名、提取、改默认值） |
| `test`     | 测试相关（新增用例、测试框架配置）       |
| `chore`    | 工具链、配置、依赖，不影响运行时逻辑     |
| `docs`     | 文档                                     |
| `style`    | 纯格式（分号、缩进），不改逻辑           |
| `perf`     | 性能优化                                 |
| `build`    | 构建系统与外部依赖                       |
| `ci`       | CI 配置                                  |
| `revert`   | 回滚                                     |

**判定边界**：

- 改默认值 / 改名 / 提取函数 → `refactor`，不是 `feat`
- 改 tsconfig / eslint / prettier → `chore`
- 配 vitest、改测试夹具 → `test`
- 只碰空格分号 → `style`；动了结构 → `refactor`

**硬规则**：

1. 祈使句、现在时：`add` / `change` / `fix`，不写 `added` / `changes`
2. 首字母小写，结尾不加句号
3. 标题 ≤ 50 字符，超长用 `-m` 补正文
4. 破坏性变更加 `!`：

```
feat(api)!: rename concatName to buildFullName

BREAKING CHANGE: concatName removed, use buildFullName instead.
```

**示例**（本仓库实际历史）：

```
refactor(default-parameter): change default last name to Blue
chore: migrate eslint config to defineConfig and add DOM lib with @ paths
test: set up vitest with jsdom and problem/solution include pattern
chore: init typescript-total with pnpm, tsconfig, prettier and eslint
```

**提交粒度**：把不相干的改动拆成多个提交。例如“换默认值”与“改测试夹具命名”应分两次提交，便于日后单独回滚。

## AI 助手行为准则

### 应该做

- 改动前先读现有配置（`tsconfig.json` / `eslint.config.js` / `vitest.config.ts`），避免覆盖已有约定
- 一次只推进一个小步骤，让用户能验证每一步
- 改动后给出明确的验收命令与预期输出
- 遇到配置弃用提示，给出新旧两种写法并说明迁移时机

### 不应该做

- 不要为了通过检查而删除或修改**故意留错**的练习代码
- 不要把 `strict` 改成 `false`，不要用 `as any` / `@ts-ignore` 绕过类型错误
- 不要一次性堆砌大量配置（“为还没出现的问题增加配置”）
- 不要引入仓库尚未使用的依赖，除非该步骤明确需要
- 不要替用户执行 `git push`，除非用户明确要求

### 回答风格

- 用表格对比新旧写法、type 选择、配置项作用
- 给出可直接复制的完整代码块，而非片段
- 分别标明“必须改”与“可选增强”，让用户自行取舍
- 报错信息先判断是 error 还是 warning，说明是否阻塞

## 目录结构

```
typescript-total/
├── src/
│   ├── reset.d.ts              # @total-typescript/ts-reset
│   ├── default-parameter.test.ts
│   └── ...                     # 练习文件
├── eslint.config.js            # flat config + defineConfig，prettier 置末尾
├── prettier.config.js          # semi: false, singleQuote
├── vitest.config.ts            # jsdom + 双 include 规则
├── tsconfig.json               # 无 baseUrl，paths 用相对写法
├── package.json
└── AGENTS.md
```

## 已知问题

- **Gitee 仓库首页显示“额，这里啥都没有呢!”**：Gitee 前端静态页缓存问题，与仓库内容无关。用 `git ls-remote origin` 可自证代码已在远程；无痕窗口访问 `/tree/main` 可正常看到文件列表。
