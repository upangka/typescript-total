# ts-file-creator-powershell Skill

## 功能说明

根据用户上传的包含文件列表（尤其是 .ts 文件）的图片，提取文件名并生成用于批量创建文件的 Windows PowerShell 命令。

## 如何触发

由于触发条件已写入 `SKILL.md` 的 `description` 中，你只需要在支持该 Skill 目录的 AI 工具（如 Claude Code, Cline 等）中，**直接上传一张包含文件列表的图片**，并输入类似以下的提示词：

> "根据这张图片，帮我创建这些文件。"
> 或者
> "解析这张图里的文件，过滤掉 solution，生成 PowerShell 创建命令。"

Agent 在扫描到你的图片和意图后，会匹配到该技能，并自动执行：提取 -> 过滤 (去掉 solution) -> 重命名 (explainer/problem 改为 test) -> 输出 PowerShell 命令的完整流程。

## 使用步骤

1. 复制 AI 生成的命令。
2. 在你的项目根目录打开 Windows PowerShell 终端。
3. 粘贴命令并回车执行，即可完成文件的批量创建。
