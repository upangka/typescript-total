/** @type {import('prettier').Config} */
export default {
  semi: false, // 语句末尾不加分号（和你现有代码风格一致）
  singleQuote: false, // 用双引号
  trailingComma: "all", // 多行时始终加尾逗号
  printWidth: 80, // 行宽 80，超了自动折行
  tabWidth: 2, // 2 空格缩进
  endOfLine: "lf", // 统一 LF，避免 Windows 的 CRLF 造成整文件 diff
}
