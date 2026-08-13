#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const jsonPath = process.argv[2] ?? "/tmp/pnpm-audit.json";

let raw;
if (jsonPath === "-") {
  try {
    raw = execFileSync("pnpm", ["audit", "--json"], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
    });
  } catch (err) {
    console.error(`[collect-audit] pnpm audit failed: ${err.message}`);
    process.exit(1);
  }
} else {
  try {
    raw = readFileSync(jsonPath, "utf8");
  } catch {
    try {
      raw = execFileSync("pnpm", ["audit", "--json"], {
        encoding: "utf8",
        stdio: ["ignore", "pipe", "pipe"],
      });
    } catch (err) {
      console.error(
        `[collect-audit] ${jsonPath} not found and pnpm audit failed: ${err.message}`,
      );
      process.exit(1);
    }
  }
}

let data;
try {
  data = JSON.parse(raw);
} catch {
  console.error(
    "[collect-audit] audit JSON is empty or invalid. Re-run 'pnpm audit --json' and check for registry/network errors.",
  );
  process.exit(1);
}

const advisories = Object.values(data.advisories ?? {});
const severityOrder = ["critical", "high", "moderate", "low"];
const groups = new Map(severityOrder.map((s) => [s, []]));

for (const adv of advisories) {
  const sev = severityOrder.includes(adv.severity) ? adv.severity : "low";
  groups.get(sev).push(adv);
}

const count = (sev) => groups.get(sev).length;
console.log(
  `summary: critical=${count("critical")} high=${count("high")} moderate=${count("moderate")} low=${count("low")}`,
);
console.log(
  "in-scope (moderate+):",
  count("critical") + count("high") + count("moderate") > 0 ? "yes" : "no",
);

const actionByModule = new Map();
for (const action of data.actions ?? []) {
  actionByModule.set(action.module, action);
}

for (const sev of severityOrder) {
  for (const adv of groups.get(sev)) {
    const action = actionByModule.get(adv.module_name);
    console.log(`\n[${adv.severity}] ${adv.module_name}@${adv.findings?.[0]?.version ?? "?"}`);
    if (adv.patched_versions) console.log(`  patched: ${adv.patched_versions}`);
    if (adv.recommendation) console.log(`  recommendation: ${adv.recommendation}`);
    const ids = [...(adv.cves ?? []), adv.github_advisory_id].filter(Boolean);
    if (ids.length) console.log(`  advisory: ${ids.join(", ")}`);
    if (adv.url) console.log(`  url: ${adv.url}`);
    const paths = new Set((adv.findings ?? []).flatMap((f) => f.paths ?? []));
    for (const p of paths) console.log(`  path: ${p}`);
    if (action) {
      console.log(
        `  action: ${action.action}${action.action === "update" && action.target ? ` -> ${action.target}` : ""}`,
      );
    }
    if (action?.action === "review") console.log("  note: manual review required, no auto-fix");
  }
}