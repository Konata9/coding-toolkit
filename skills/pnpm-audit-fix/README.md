# pnpm Audit Fix

> 简体中文: [README.zh-CN.md](README.zh-CN.md)

Audit and fix security vulnerabilities in pnpm dependencies — with a human gate on every change.

## Install as a skill

Install only this skill from the repo:

```bash
npx skills add https://github.com/Konata9/coding-toolkit/tree/main/skills/pnpm-audit-fix
```

Alternatively, select it by name from the repo:

```bash
npx skills add Konata9/coding-toolkit -s pnpm-audit-fix
```

Or copy this folder into your project's `skills/` directory.

## What it does

1. Scans the project with `pnpm audit`
2. Produces a pre-fix report covering **moderate, high and critical** issues (low is optional)
3. Waits for your explicit confirmation before touching anything
4. Applies the smallest safe fix for each issue and verifies the result

## When to use

- You ask to fix pnpm audit issues, e.g. "修复 audit 漏洞" / "帮我进行 pnpm audit 修复"
- You want a vulnerability report before deciding what to fix
- You want to fix transitive dependencies via `pnpm.overrides` without breaking existing pins

Not for: npm/yarn projects, or directly mutating `package.json` without a report first.

## Default behavior

| Severity | In report | Fixed by default |
|----------|-----------|------------------|
| critical | yes | yes (after confirm) |
| high | yes | yes (after confirm) |
| moderate | yes | yes (after confirm) |
| low | yes | only if you opt in |

## Risk and boundaries

- **Never modifies files without your confirmation.** Cancel at any time — nothing changes.
- **Breaking-change risk**: major version jumps are flagged and require explicit approval.
- **`pnpm audit --fix` is a last resort.** It may add overrides beyond the agreed scope; every diff is reviewed before keeping.
- Existing `pnpm.overrides` entries unrelated to the fix are never removed.
- If the audit itself fails (registry/network), the skill stops and reports instead of guessing versions.
- Low-severity issues are never fixed unless you explicitly include them.

## Requirements

- `pnpm` (verify with `pnpm --version`; install via `corepack enable` or `npm i -g pnpm`)
- Node.js 18+ (only needed for the optional `scripts/collect-audit.mjs` helper)

## Files

| File | Purpose |
|------|---------|
| `SKILL.md` | Execution rules for AI agents (trigger, workflow, confirmation gate) |
| `report-template.md` | Fixed report layout used before any fix is applied |
| `scripts/collect-audit.mjs` | Optional helper that parses `pnpm audit --json` into a per-advisory summary |