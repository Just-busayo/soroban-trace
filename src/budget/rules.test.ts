import assert from "node:assert/strict";
import test from "node:test";
import type { ResourceSummary } from "../types.js";
import { diffResources, evaluateBudget, formatBudgetReport } from "./rules.js";

const SAMPLE: ResourceSummary = {
  cpuInstructions: 50_000,
  readBytes: 2_048,
  writeBytes: 512,
  minResourceFee: "100000",
  readOnlyKeys: 2,
  readWriteKeys: 1,
  eventCount: 1,
  contractId: "CAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
  functionName: "transfer",
};

test("evaluateBudget passes when all metrics are within limits", () => {
  const result = evaluateBudget(SAMPLE, {
    maxCpuInstructions: 100_000,
    maxReadBytes: 4_096,
    maxWriteBytes: 1_024,
    maxResourceFee: "200000",
  });
  assert.equal(result.pass, true);
  assert.equal(result.violations.length, 0);
  assert.equal(result.utilization.maxCpuInstructions, 50);
  assert.match(formatBudgetReport(result, "markdown"), /PASS/);
});

test("evaluateBudget reports violations and honors perContract overrides", () => {
  const result = evaluateBudget(SAMPLE, {
    maxCpuInstructions: 100_000,
    perContract: {
      [SAMPLE.contractId!]: { maxCpuInstructions: 25_000 },
    },
  });
  assert.equal(result.pass, false);
  assert.equal(result.violations.length, 1);
  assert.equal(result.violations[0]?.metric, "maxCpuInstructions");
  assert.match(formatBudgetReport(result, "text"), /FAIL/);
});

test("diffResources calculates deltas and percentages", () => {
  const next: ResourceSummary = { ...SAMPLE, cpuInstructions: 75_000, eventCount: 3 };
  const diffs = diffResources(SAMPLE, next);
  const cpu = diffs.find((d) => d.metric === "cpuInstructions");
  assert.equal(cpu?.delta, 25_000);
  assert.equal(cpu?.percentChange, 50);
});
