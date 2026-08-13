# pnpm Audit Fix（中文版）

> English version: [README.md](README.md)

修复 pnpm 依赖中的安全漏洞——每一步修改都有人工确认门槛。

## 安装为 skill

从仓库中仅安装本 skill：

```bash
npx skills add https://github.com/Konata9/coding-toolkit/tree/main/skills/pnpm-audit-fix
```

也可以按名称从仓库中选择：

```bash
npx skills add Konata9/coding-toolkit -s pnpm-audit-fix
```

或把整个文件夹复制到项目的 `skills/` 目录下。

## 功能

1. 使用 `pnpm audit` 扫描项目
2. 生成修复前报告，默认覆盖 **moderate / high / critical**（low 可选）
3. 在你明确确认前不修改任何文件
4. 对每个问题采用最小安全修复，并验证结果

## 何时使用

- 你要求修复 pnpm audit 问题，例如「修复 audit 漏洞」「帮我进行 pnpm audit 修复」「pnpm audit 修复」
- 你想在决定修什么之前先看一份漏洞报告
- 你想通过 `pnpm.overrides` 修复传递依赖，同时不破坏已有的版本锁定

不适用：npm / yarn 项目；或未经报告直接修改 `package.json`。

## 默认行为

| 严重级别 | 出现在报告中 | 默认修复 |
|----------|--------------|----------|
| critical | 是 | 是（确认后） |
| high | 是 | 是（确认后） |
| moderate | 是 | 是（确认后） |
| low | 是 | 仅当主动选择纳入 |

报告会以你使用的语言呈现（中文或英文）。

## 风险与边界

- **未经确认绝不修改文件。** 随时可取消——不会留下任何改动。
- **Breaking change 风险**：大版本升级会被标记，并要求明确确认。
- **`pnpm audit --fix` 仅作最后手段。** 它可能加入超出约定范围的 overrides；每次 diff 都会复核后才保留。
- 与本次修复无关的既有 `pnpm.overrides` 条目绝不会被删除。
- 若 audit 本身失败（registry / 网络问题），skill 会停止并报告，而不是猜测版本。
- low 级别问题除非你明确要求，否则绝不修复。

## 环境要求

- `pnpm`（用 `pnpm --version` 校验；安装方式：`corepack enable` 或 `npm i -g pnpm`）
- Node.js 18+（仅可选辅助脚本 `scripts/collect-audit.mjs` 需要）

## 文件结构

| 文件 | 用途 |
|------|------|
| `SKILL.md` | 面向 AI agent 的执行规范（触发、工作流、确认门槛） |
| `report-template.md` | 修复前固定报告版式（含中英模板） |
| `scripts/collect-audit.mjs` | 可选辅助脚本，将 `pnpm audit --json` 解析为按漏洞分组的摘要 |