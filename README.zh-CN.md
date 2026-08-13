# Coding Toolkit（中文版）

一个面向编码工作流的 agent skill 合集。每个 skill 是 `skills/` 下的独立文件夹，可使用 [skills CLI](https://github.com/vercel-labs/skills) 安装。

> English: [README.md](README.md)

## Skills 列表

| Skill | 说明 | 安装命令 |
|-------|------|----------|
| [pnpm-audit-fix](skills/pnpm-audit-fix/README.zh-CN.md) | 审计 pnpm 依赖并在用户确认后修复安全漏洞 | `npx skills add Konata9/coding-toolkit -s pnpm-audit-fix` |

## 安装 skill

安装本仓库全部 skills：

```bash
npx skills add Konata9/coding-toolkit
```

通过直达路径安装单个 skill：

```bash
npx skills add https://github.com/Konata9/coding-toolkit/tree/main/skills/pnpm-audit-fix
```

或按名称选择：

```bash
npx skills add Konata9/coding-toolkit -s pnpm-audit-fix
```

## 目录结构

```
skills/
└── pnpm-audit-fix/   # 审计并修复 pnpm 依赖安全漏洞
```

## 贡献

新增 skill 时，在 `skills/<name>/` 下创建含 `name` 与 `description` frontmatter 的 `SKILL.md`，并附一份面向人的 `README.md`。规范详见 [skills 文档](https://github.com/vercel-labs/skills)。