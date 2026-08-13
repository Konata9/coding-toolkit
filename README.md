# Coding Toolkit

A collection of agent skills for coding workflows. Each skill is a self-contained folder under `skills/`, installable with the [skills CLI](https://github.com/vercel-labs/skills).

> 简体中文: [README.zh-CN.md](README.zh-CN.md)

## Skills

| Skill | Description | Install |
|-------|-------------|---------|
| [pnpm-audit-fix](skills/pnpm-audit-fix/README.md) | Audits pnpm dependencies and fixes vulnerabilities after user confirmation | `npx skills add Konata9/coding-toolkit -s pnpm-audit-fix` |

## Install a skill

Install all skills from this repo:

```bash
npx skills add Konata9/coding-toolkit
```

Install a single skill by direct path:

```bash
npx skills add https://github.com/Konata9/coding-toolkit/tree/main/skills/pnpm-audit-fix
```

Or select a skill by name:

```bash
npx skills add Konata9/coding-toolkit -s pnpm-audit-fix
```

## Structure

```
skills/
└── pnpm-audit-fix/   # Audit and fix pnpm dependency vulnerabilities
```

## Contributing

To add a skill, create `skills/<name>/SKILL.md` with `name` and `description` frontmatter, plus a `README.md` for humans. See the [skills docs](https://github.com/vercel-labs/skills) for the spec.