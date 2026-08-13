# pnpm Audit Report Template

Use this structure when presenting the pre-fix report (Step 3).

**Language rule**: render the report in the user's language. Chinese users get the Chinese template below; English users get the English template at the end of this file. Never mix languages in a single report.

```markdown
# pnpm Audit 修复报告

**项目**: [package.json name]
**扫描时间**: [ISO date]
**pnpm 版本**: [from pnpm --version]
**默认修复范围**: moderate / high / critical（需确认后执行）

## 摘要

| 级别 | 数量 | 默认是否修复 |
|------|------|--------------|
| critical | N | 是 |
| high | N | 是 |
| moderate | N | 是 |
| low | N | 否（确认时可选择「包含 low」） |

[若 moderate+ 为 0：说明默认范围无待修项；若存在 low，在下方列出供可选修复。]

## 待修复项（moderate / high / critical）

### 1. [package-name]

| 字段 | 值 |
|------|-----|
| 严重程度 | critical / high / moderate |
| 当前版本 | x.y.z |
| 修复目标版本 | >=a.b.c |
| CVE | CVE-XXXX-XXXX |
| 参考 | [advisory URL] |
| 依赖路径 | `. > foo@1.0.0 > bar@2.0.0 > [package]@x.y.z` |
| 修复方式 | 直接依赖升级 / pnpm.overrides / 需人工评估 |
| 风险说明 | [breaking change / dev-only / 无风险 patch 等] |

**修复计划**: [一句话描述具体操作]

---

### 2. [next package]
...

## 可选修复项（low，默认不纳入）

| # | 包名 | 版本 | 路径 | 修复目标 | 修复计划 |
|---|------|------|------|----------|----------|
| L1 | example | 1.0.0 | `. > ...` | >=1.0.1 | pnpm.overrides 锁定 |

## 执行计划汇总

确认默认范围后将执行：

1. [操作 1]
2. [操作 2]
3. `pnpm install`
4. `pnpm audit --audit-level moderate` 验证

---

**请确认修复范围：**

- 「确认」→ 修复全部 moderate / high / critical
- 「仅 high/critical」→ 跳过 moderate
- 「包含 low」→ 默认范围 + low
- 「取消」→ 不修改
- 或指定条目编号
```

## Field mapping from `pnpm audit --json`

| Report field | JSON source |
| -------------- | ------------- |
| Package name | `advisories[id].module_name` |
| Severity | `advisories[id].severity` |
| Current version | `advisories[id].findings[0].version` |
| Patched versions | `advisories[id].patched_versions` |
| CVE | `advisories[id].cves` |
| Advisory URL | `advisories[id].url` |
| Paths | `advisories[id].findings[].paths` |
| Suggested target | `actions[].target` where `action === "update"` |

## Example (moderate only, no high/critical)

```markdown
# pnpm Audit 修复报告

**项目**: example-project
**扫描时间**: 2026-06-09
**pnpm 版本**: 8.15.5
**默认修复范围**: moderate / high / critical

## 摘要

| 级别 | 数量 | 默认是否修复 |
|------|------|--------------|
| critical | 0 | — |
| high | 0 | — |
| moderate | 7 | 是 |
| low | 1 | 否 |

## 待修复项（moderate / high / critical）

### 1. micromatch

| 字段 | 值 |
|------|-----|
| 严重程度 | moderate |
| 当前版本 | 4.0.5 |
| 修复目标版本 | >=4.0.8 |
| CVE | CVE-2024-4067 |
| 依赖路径 | `. > lint-staged@12.5.0 > micromatch@4.0.5` |
| 修复方式 | pnpm.overrides |
| 风险说明 | dev 依赖链，patch 升级 |

**修复计划**: 在 `pnpm.overrides` 中将 micromatch 锁定为 4.0.8

---

### 2. js-yaml
...

## 可选修复项（low，默认不纳入）

| # | 包名 | 版本 | 路径 | 修复目标 | 修复计划 |
|---|------|------|------|----------|----------|
| L1 | uuid | 3.x | `. > nyc > uuid` | 需人工评估 | action: review |

## 执行计划汇总

1. 更新 `pnpm.overrides`（micromatch、brace-expansion 等）
2. `pnpm install`
3. `pnpm audit --audit-level moderate` 验证

---

**请确认修复范围：** 确认 / 仅 high/critical / 包含 low / 取消 / 指定编号
```

## English template

For English-speaking users, render the report in English using this structure:

```markdown
# pnpm Audit Fix Report

**Project**: [package.json name]
**Scan time**: [ISO date]
**pnpm version**: [from pnpm --version]
**Default fix scope**: moderate / high / critical (applied only after confirmation)

## Summary

| Severity | Count | Fixed by default |
|----------|-------|------------------|
| critical | N | yes |
| high | N | yes |
| moderate | N | yes |
| low | N | no (opt in at confirmation) |

## Items to fix (moderate / high / critical)

### 1. [package-name]

| Field | Value |
|-------|-------|
| Severity | critical / high / moderate |
| Current version | x.y.z |
| Fix target | >=a.b.c |
| CVE | CVE-XXXX-XXXX |
| Reference | [advisory URL] |
| Dependency path | `. > foo@1.0.0 > bar@2.0.0 > [package]@x.y.z` |
| Fix approach | direct bump / pnpm.overrides / manual review |
| Risk | [breaking change / dev-only / safe patch] |

**Fix plan**: [one sentence describing the concrete action]

---

### 2. [next package]
...

## Optional items (low, excluded by default)

| # | Package | Version | Path | Fix target | Fix plan |
|---|---------|---------|------|------------|----------|
| L1 | example | 1.0.0 | `. > ...` | >=1.0.1 | pnpm.overrides pin |

## Planned actions

1. [action 1]
2. [action 2]
3. `pnpm install`
4. `pnpm audit --audit-level moderate` to verify

---

**Confirm the fix scope:**

- "Confirm" / "yes" → fix all moderate / high / critical
- "high/critical only" → skip moderate
- "include low" → default scope + low
- "cancel" → no changes
- or list item numbers (e.g. "only fix 1, 3")
```
