# Issues Backlog

This file mirrors all **75 scoped issues** filed on [GitHub Issues](https://github.com/soroban-relay-labs/soroban-trace/issues) with identical issue numbers, titles, and labels.

## Summary

- **Total**: 75 (60% `trivial`: 45, 27% `medium`: 20, 13% `high`: 10)
- **Good first issues**: 5
- **Labels on every issue**: `bug`/`enhancement` + `module:<name>` + `trivial`/`medium`/`high` + `Stellar Wave`

| Module | Label | Trivial | Medium | High | Total |
|---|---|---|---|---|---|
| Module 1 — XDR Decoder & Footprint | `module:xdr-decoder` | 9 | 4 | 2 | 15 |
| Module 2 — RPC Simulation Client | `module:simulator` | 9 | 4 | 2 | 15 |
| Module 3 — Budget Rules & Diffing | `module:budget-rules` | 9 | 4 | 2 | 15 |
| Module 4 — CLI & Formatters | `module:cli` | 9 | 4 | 2 | 15 |
| Module 5 — Fixtures, Docs & DX | `module:docs-dx` | 9 | 4 | 2 | 15 |

> Comment on an issue to claim it and wait for assignment before opening a PR. See [CONTRIBUTING.md](CONTRIBUTING.md).

---

## Module 1 — XDR Decoder & Footprint

### Effort: `trivial` (9)

#### [#1 — Decode scvContractInstance in formatScVal](https://github.com/soroban-relay-labs/soroban-trace/issues/1)

**Labels:** `enhancement`, `module:xdr-decoder`, `trivial`, `Stellar Wave`, `good first issue`

**Problem:** formatScVal in src/decoder/scval.ts falls back to unknown for scvContractInstance.

**What to do:** Handle scvContractInstance (executable type & wasmHash) in src/decoder/scval.ts.

**Acceptance criteria:**
- [ ] scvContractInstance returns structured summary
- [ ] decoder.test.ts covers scvContractInstance

#### [#2 — Add stringifyScVal test coverage for vec, map, bytes, and error](https://github.com/soroban-relay-labs/soroban-trace/issues/2)

**Labels:** `enhancement`, `module:xdr-decoder`, `trivial`, `Stellar Wave`

**Problem:** src/decoder/decoder.test.ts tests primitives and symbol, leaving vec, map, bytes, and error formatting untested.

**What to do:** Add assertions for vec, map, bytes (truncation > 16 hex chars), and error in src/decoder/decoder.test.ts.

**Acceptance criteria:**
- [ ] All ScVal branches covered in decoder.test.ts
- [ ] npm test passes

#### [#3 — Decode fee-bump inner transaction hash and source account cleanly](https://github.com/soroban-relay-labs/soroban-trace/issues/3)

**Labels:** `bug`, `module:xdr-decoder`, `trivial`, `Stellar Wave`

**Problem:** decodeEnvelope in src/decoder/envelope.ts parses v1 from fee-bump innerTx but omits feeSource account.

**What to do:** Include feeSource on DecodedEnvelope when envelopeType is envelopeTypeTxFeeBump.

**Acceptance criteria:**
- [ ] Fee-bump envelope reports feeSource
- [ ] decoder.test.ts covers fee-bump envelope

#### [#4 — Decode memoReturn hash in decodeEnvelope](https://github.com/soroban-relay-labs/soroban-trace/issues/4)

**Labels:** `enhancement`, `module:xdr-decoder`, `trivial`, `Stellar Wave`

**Problem:** src/decoder/envelope.ts decodes memoText, memoId, and memoHash, while memoReturn omits its hex value.

**What to do:** Add memoReturn hex formatting in src/decoder/envelope.ts.

**Acceptance criteria:**
- [ ] memoReturn includes hex value
- [ ] decoder.test.ts tests memoReturn

#### [#5 — Decode payment and createAccount classic operation summaries](https://github.com/soroban-relay-labs/soroban-trace/issues/5)

**Labels:** `enhancement`, `module:xdr-decoder`, `trivial`, `Stellar Wave`

**Problem:** decodeOperation in src/decoder/envelope.ts returns only the bare type name for classic operations.

**What to do:** Format destination/amount/asset summaries for payment and createAccount in src/decoder/envelope.ts.

**Acceptance criteria:**
- [ ] Classic payment op displays readable summary
- [ ] decoder.test.ts covers classic payment

#### [#6 — Decode restoreFootprint and extendFootprintTtl operation types](https://github.com/soroban-relay-labs/soroban-trace/issues/6)

**Labels:** `enhancement`, `module:xdr-decoder`, `trivial`, `Stellar Wave`

**Problem:** Soroban TTL/restore operations in src/decoder/envelope.ts emit bare type strings.

**What to do:** Add concise summaries for extendFootprintTtl and restoreFootprint in src/decoder/envelope.ts.

**Acceptance criteria:**
- [ ] TTL ops include extendTo ledger count
- [ ] Unit tests cover both operations

#### [#7 — Include contractData key ScVal preview in summarizeLedgerKey](https://github.com/soroban-relay-labs/soroban-trace/issues/7)

**Labels:** `enhancement`, `module:xdr-decoder`, `trivial`, `Stellar Wave`

**Problem:** summarizeLedgerKey in src/decoder/footprint.ts reports durability and contractId but omits the key name.

**What to do:** Decode key() via formatScVal and attach keySummary to LedgerKeySummary.

**Acceptance criteria:**
- [ ] LedgerKeySummary includes keySummary
- [ ] Unit test verifies contractData key

#### [#8 — Add account and trustline summaries in summarizeLedgerKey](https://github.com/soroban-relay-labs/soroban-trace/issues/8)

**Labels:** `enhancement`, `module:xdr-decoder`, `trivial`, `Stellar Wave`

**Problem:** summarizeLedgerKey in src/decoder/footprint.ts only inspects contractData and contractCode.

**What to do:** Add summaries for account and trustline LedgerKey variants.

**Acceptance criteria:**
- [ ] Account and trustline keys include readable IDs
- [ ] Unit test covers account LedgerKey

#### [#9 — Handle malformed base64 XDR with concise error message](https://github.com/soroban-relay-labs/soroban-trace/issues/9)

**Labels:** `bug`, `module:xdr-decoder`, `trivial`, `Stellar Wave`

**Problem:** decodeEnvelope passes invalid base64 straight to xdr.TransactionEnvelope.fromXDR.

**What to do:** Wrap XDR parsing errors with a clear message in src/decoder/envelope.ts.

**Acceptance criteria:**
- [ ] Invalid base64 throws descriptive error
- [ ] decoder.test.ts covers invalid XDR

### Effort: `medium` (4)

#### [#10 — Decode nested SorobanAuthorizedInvocation trees](https://github.com/soroban-relay-labs/soroban-trace/issues/10)

**Labels:** `enhancement`, `module:xdr-decoder`, `medium`, `Stellar Wave`

**Problem:** decodeAuthEntries in src/decoder/footprint.ts only counts subInvocations instead of decoding them.

**What to do:** Return recursive subInvocations summaries with contractId and functionName.

**Acceptance criteria:**
- [ ] Auth entries include full invocation tree
- [ ] Unit test verifies nested sub-invocations

#### [#11 — Decode contract event XDR arrays from simulation responses](https://github.com/soroban-relay-labs/soroban-trace/issues/11)

**Labels:** `enhancement`, `module:xdr-decoder`, `medium`, `Stellar Wave`

**Problem:** src/decoder/ has no helper to decode base64 DiagnosticEvent or ContractEvent XDR strings.

**What to do:** Add decodeDiagnosticEvents in src/decoder/events.ts and export from src/index.ts.

**Acceptance criteria:**
- [ ] Decodes topics and data via formatScVal
- [ ] Unit tests cover event XDR decoding

#### [#12 — Decode Wasm upload and createContract host functions](https://github.com/soroban-relay-labs/soroban-trace/issues/12)

**Labels:** `enhancement`, `module:xdr-decoder`, `medium`, `Stellar Wave`

**Problem:** decodeOperation in src/decoder/envelope.ts handles hostFunctionTypeInvokeContract only.

**What to do:** Decode hostFunctionTypeUploadContractWasm (byte length & hash) and hostFunctionTypeCreateContract.

**Acceptance criteria:**
- [ ] Upload and createContract show readable summaries
- [ ] Unit tests cover both host functions

#### [#13 — Add unit tests for decodeFootprint and SorobanTransactionData ext v1](https://github.com/soroban-relay-labs/soroban-trace/issues/13)

**Labels:** `enhancement`, `module:xdr-decoder`, `medium`, `Stellar Wave`

**Problem:** src/decoder/footprint.ts has no direct unit test file.

**What to do:** Create src/decoder/footprint.test.ts covering RO/RW keys, instructions, and resourceFee.

**Acceptance criteria:**
- [ ] footprint.test.ts covers RO/RW classification
- [ ] npm test passes

### Effort: `high` (2)

#### [#14 — Add contract spec (contractspecv0) custom section decoder](https://github.com/soroban-relay-labs/soroban-trace/issues/14)

**Labels:** `enhancement`, `module:xdr-decoder`, `high`, `Stellar Wave`

**Problem:** Developers inspecting WASM uploads cannot decode Soroban contract specs directly in soroban-trace.

**What to do:** Add src/decoder/spec.ts to extract and decode contractspecv0 entries from WASM binaries.

**Acceptance criteria:**
- [ ] Decodes exported function signatures and error enums
- [ ] Unit tests cover compiled WASM fixture

#### [#15 — Add full Soroban transaction replay timeline formatter](https://github.com/soroban-relay-labs/soroban-trace/issues/15)

**Labels:** `enhancement`, `module:xdr-decoder`, `high`, `Stellar Wave`

**Problem:** Multi-operation/multi-auth transactions lack a unified structured trace tree.

**What to do:** Implement buildTraceTree(decoded, events) combining operations, auth trees, footprint, and events.

**Acceptance criteria:**
- [ ] Produces deterministic JSON trace tree
- [ ] Unit tests verify full timeline output

---

## Module 2 — RPC Simulation Client

### Effort: `trivial` (9)

#### [#16 — Validate rpcUrl starts with http:// or https://](https://github.com/soroban-relay-labs/soroban-trace/issues/16)

**Labels:** `enhancement`, `module:simulator`, `trivial`, `Stellar Wave`, `good first issue`

**Problem:** createRpcClient in src/simulator/rpc.ts only checks non-empty string.

**What to do:** Validate URL protocol via new URL(rpcUrl) in src/simulator/rpc.ts.

**Acceptance criteria:**
- [ ] Invalid protocol throws descriptive error
- [ ] rpc.test.ts covers ftp:// and invalid URLs

#### [#17 — Expose getNetwork method on createRpcClient](https://github.com/soroban-relay-labs/soroban-trace/issues/17)

**Labels:** `enhancement`, `module:simulator`, `trivial`, `Stellar Wave`

**Problem:** src/simulator/rpc.ts exposes getHealth, getLatestLedger, and simulateTransaction but omits getNetwork.

**What to do:** Add getNetwork() helper to createRpcClient in src/simulator/rpc.ts.

**Acceptance criteria:**
- [ ] getNetwork posts JSON-RPC getNetwork
- [ ] rpc.test.ts verifies response

#### [#18 — Expose getTransaction method on createRpcClient](https://github.com/soroban-relay-labs/soroban-trace/issues/18)

**Labels:** `enhancement`, `module:simulator`, `trivial`, `Stellar Wave`

**Problem:** src/simulator/rpc.ts cannot fetch historical transaction status/result by hash.

**What to do:** Add getTransaction(hash) to createRpcClient in src/simulator/rpc.ts.

**Acceptance criteria:**
- [ ] getTransaction passes hash param
- [ ] rpc.test.ts tests getTransaction

#### [#19 — Surface restorePreamble flag in summarizeSimulation](https://github.com/soroban-relay-labs/soroban-trace/issues/19)

**Labels:** `enhancement`, `module:simulator`, `trivial`, `Stellar Wave`

**Problem:** summarizeSimulation in src/simulator/rpc.ts ignores result.restorePreamble when archived state needs restoration.

**What to do:** Include needsRestore boolean and restoreMinResourceFee when restorePreamble is present.

**Acceptance criteria:**
- [ ] needsRestore is true when restorePreamble exists
- [ ] rpc.test.ts covers restorePreamble

#### [#20 — Handle HTTP 429 and 503 with clear status message in createRpcClient](https://github.com/soroban-relay-labs/soroban-trace/issues/20)

**Labels:** `bug`, `module:simulator`, `trivial`, `Stellar Wave`

**Problem:** createRpcClient throws generic Soroban RPC HTTP status without mentioning retryability.

**What to do:** Include statusText and retry-after header hint in HTTP errors in src/simulator/rpc.ts.

**Acceptance criteria:**
- [ ] 429/503 error includes retry hint
- [ ] rpc.test.ts verifies error text

#### [#21 — Allow custom HTTP headers in RpcClientOptions](https://github.com/soroban-relay-labs/soroban-trace/issues/21)

**Labels:** `enhancement`, `module:simulator`, `trivial`, `Stellar Wave`

**Problem:** Enterprise RPC providers require Authorization or API-key headers.

**What to do:** Add optional headers?: Record<string, string> in RpcClientOptions.

**Acceptance criteria:**
- [ ] Custom headers merge with Content-Type
- [ ] rpc.test.ts asserts header forwarding

#### [#22 — Add request timeout test for createRpcClient](https://github.com/soroban-relay-labs/soroban-trace/issues/22)

**Labels:** `enhancement`, `module:simulator`, `trivial`, `Stellar Wave`

**Problem:** timeoutMs in createRpcClient uses AbortController but has no unit test.

**What to do:** Add unit test in src/simulator/rpc.test.ts verifying AbortError on slow fetch.

**Acceptance criteria:**
- [ ] Short timeout aborts pending fetch cleanly
- [ ] npm test passes

#### [#23 — Include latestLedger in ResourceSummary when available](https://github.com/soroban-relay-labs/soroban-trace/issues/23)

**Labels:** `enhancement`, `module:simulator`, `trivial`, `Stellar Wave`

**Problem:** summarizeSimulation discards result.latestLedger.

**What to do:** Add optional latestLedger?: number on ResourceSummary.

**Acceptance criteria:**
- [ ] latestLedger preserved when present
- [ ] rpc.test.ts verifies field

#### [#24 — Add memBytes field to ResourceSummary](https://github.com/soroban-relay-labs/soroban-trace/issues/24)

**Labels:** `enhancement`, `module:simulator`, `trivial`, `Stellar Wave`

**Problem:** summarizeSimulation falls back to cost.memBytes only when readBytes is 0.

**What to do:** Add explicit memBytes?: number field alongside readBytes.

**Acceptance criteria:**
- [ ] memBytes populated from cost.memBytes
- [ ] rpc.test.ts checks both fields

### Effort: `medium` (4)

#### [#25 — Add bounded exponential backoff retry option to createRpcClient](https://github.com/soroban-relay-labs/soroban-trace/issues/25)

**Labels:** `enhancement`, `module:simulator`, `medium`, `Stellar Wave`

**Problem:** Transient RPC 429/503 errors fail immediately in src/simulator/rpc.ts.

**What to do:** Add optional retries?: number and retryDelayMs?: number to createRpcClient.

**Acceptance criteria:**
- [ ] Retries transient 429/503 while failing 400 immediately
- [ ] rpc.test.ts verifies retry count

#### [#26 — Extract decoded return value from simulateTransaction results](https://github.com/soroban-relay-labs/soroban-trace/issues/26)

**Labels:** `enhancement`, `module:simulator`, `medium`, `Stellar Wave`

**Problem:** summarizeSimulation ignores result.results[0].xdr.

**What to do:** Decode return value via formatScVal when results[0].xdr is present.

**Acceptance criteria:**
- [ ] Return value decoded into ScValSummary
- [ ] rpc.test.ts covers return value decoding

#### [#27 — Support batch simulating multiple XDR envelopes concurrently](https://github.com/soroban-relay-labs/soroban-trace/issues/27)

**Labels:** `enhancement`, `module:simulator`, `medium`, `Stellar Wave`

**Problem:** Teams checking several contract entrypoints must invoke simulateTransaction one by one.

**What to do:** Add simulateBatch(client, envelopes, { concurrency }) helper in src/simulator/batch.ts.

**Acceptance criteria:**
- [ ] Respects concurrency limit
- [ ] Unit tests verify ordered results

#### [#28 — Add RPC health preflight check helper before simulation](https://github.com/soroban-relay-labs/soroban-trace/issues/28)

**Labels:** `enhancement`, `module:simulator`, `medium`, `Stellar Wave`

**Problem:** simulate command does not check getHealth() when RPC is degraded.

**What to do:** Add assertRpcHealthy(client) returning latestLedger or actionable error.

**Acceptance criteria:**
- [ ] Throws clear message when status !== healthy
- [ ] Unit tests cover healthy/unhealthy responses

### Effort: `high` (2)

#### [#29 — Add offline replay cache for simulation responses](https://github.com/soroban-relay-labs/soroban-trace/issues/29)

**Labels:** `enhancement`, `module:simulator`, `high`, `Stellar Wave`

**Problem:** Repeated CI runs hit live Soroban RPC unnecessarily for unchanged XDRs.

**What to do:** Add optional JSON cache layer keying simulation responses by XDR SHA-256.

**Acceptance criteria:**
- [ ] Cache hits skip network fetch
- [ ] Unit tests verify hit/miss/TTL expiry

#### [#30 — Add integration test suite against Stellar Testnet/local quickstart RPC](https://github.com/soroban-relay-labs/soroban-trace/issues/30)

**Labels:** `enhancement`, `module:simulator`, `high`, `Stellar Wave`

**Problem:** All simulator tests currently run against mocks only.

**What to do:** Add opt-in npm run test:integration exercising getHealth and simulateTransaction.

**Acceptance criteria:**
- [ ] Runs cleanly when SOROBAN_RPC_URL is set
- [ ] Excluded from offline npm test

---

## Module 3 — Budget Rules & Diffing

### Effort: `trivial` (9)

#### [#31 — Validate negative numbers are rejected by loadBudgetConfig](https://github.com/soroban-relay-labs/soroban-trace/issues/31)

**Labels:** `enhancement`, `module:budget-rules`, `trivial`, `Stellar Wave`, `good first issue`

**Problem:** loadBudgetConfig in src/budget/rules.ts accepts negative budget values.

**What to do:** Reject negative numeric limits and non-numeric maxResourceFee strings in loadBudgetConfig.

**Acceptance criteria:**
- [ ] Negative limits throw descriptive error
- [ ] rules.test.ts tests invalid configs

#### [#32 — Include warning threshold (e.g. warnPercent) in BudgetConfig](https://github.com/soroban-relay-labs/soroban-trace/issues/32)

**Labels:** `enhancement`, `module:budget-rules`, `trivial`, `Stellar Wave`

**Problem:** Teams cannot flag metrics approaching 80-90% of budget before hard failure.

**What to do:** Add optional warnPercent?: number returning warnings[] on BudgetCheckResult.

**Acceptance criteria:**
- [ ] Metrics above warnPercent appear in warnings
- [ ] rules.test.ts covers warning vs violation

#### [#33 — Support maxEventCount limit in BudgetLimits](https://github.com/soroban-relay-labs/soroban-trace/issues/33)

**Labels:** `enhancement`, `module:budget-rules`, `trivial`, `Stellar Wave`

**Problem:** BudgetLimits in src/types.ts lacks eventCount limiting.

**What to do:** Add optional maxEventCount check in evaluateBudget.

**Acceptance criteria:**
- [ ] Violations fire when eventCount > maxEventCount
- [ ] rules.test.ts covers maxEventCount

#### [#34 — Handle BigInt fee deltas safely in diffResources](https://github.com/soroban-relay-labs/soroban-trace/issues/34)

**Labels:** `bug`, `module:budget-rules`, `trivial`, `Stellar Wave`

**Problem:** diffResources in src/budget/rules.ts casts minResourceFee via Number().

**What to do:** Preserve precision for large stroop values in diffResources.

**Acceptance criteria:**
- [ ] No precision loss on large fee strings
- [ ] rules.test.ts tests diffResources fee delta

#### [#35 — Sort violations by severity/percent over budget](https://github.com/soroban-relay-labs/soroban-trace/issues/35)

**Labels:** `enhancement`, `module:budget-rules`, `trivial`, `Stellar Wave`

**Problem:** evaluateBudget returns violations in static field order.

**What to do:** Sort violations descending by overage ratio for clearer CI logs.

**Acceptance criteria:**
- [ ] Highest overage appears first
- [ ] rules.test.ts asserts order

#### [#36 — Add markdown diff table formatter formatDiffReport](https://github.com/soroban-relay-labs/soroban-trace/issues/36)

**Labels:** `enhancement`, `module:budget-rules`, `trivial`, `Stellar Wave`

**Problem:** diffResources only emits raw JSON in the CLI.

**What to do:** Add formatDiffReport(deltas, format) supporting text, json, and markdown.

**Acceptance criteria:**
- [ ] Markdown output renders clean GFM table
- [ ] rules.test.ts tests all 3 formats

#### [#37 — Support per-function budget overrides (perFunction)](https://github.com/soroban-relay-labs/soroban-trace/issues/37)

**Labels:** `enhancement`, `module:budget-rules`, `trivial`, `Stellar Wave`

**Problem:** evaluateBudget supports perContract overrides but not contract::function overrides.

**What to do:** Support optional perFunction keyed by contractId::functionName or functionName.

**Acceptance criteria:**
- [ ] Function override takes precedence over contract/global
- [ ] rules.test.ts tests override precedence

#### [#38 — Add unit tests for loadBudgetConfig missing and malformed JSON](https://github.com/soroban-relay-labs/soroban-trace/issues/38)

**Labels:** `enhancement`, `module:budget-rules`, `trivial`, `Stellar Wave`

**Problem:** src/budget/rules.test.ts does not test loadBudgetConfig error paths.

**What to do:** Add temp-dir tests for missing file, invalid JSON, and array JSON.

**Acceptance criteria:**
- [ ] All 3 invalid cases throw clear errors
- [ ] npm test passes

#### [#39 — Include utilization percent in text formatBudgetReport](https://github.com/soroban-relay-labs/soroban-trace/issues/39)

**Labels:** `enhancement`, `module:budget-rules`, `trivial`, `Stellar Wave`

**Problem:** Text report in src/budget/rules.ts only lists violations when failing.

**What to do:** Append concise utilization percentages on pass and fail.

**Acceptance criteria:**
- [ ] Text output shows utilization summary
- [ ] rules.test.ts verifies output

### Effort: `medium` (4)

#### [#40 — Add JSON Schema file for soroban-budget.json editor autocomplete](https://github.com/soroban-relay-labs/soroban-trace/issues/40)

**Labels:** `enhancement`, `module:budget-rules`, `medium`, `Stellar Wave`

**Problem:** Users writing soroban-budget.json have no IDE schema completion.

**What to do:** Add schemas/soroban-budget.schema.json matching BudgetConfig and reference it in fixtures/soroban-budget.example.json.

**Acceptance criteria:**
- [ ] Schema covers all BudgetLimits and perContract fields
- [ ] Lint validates schema JSON

#### [#41 — Add percentage regression threshold mode to diffResources](https://github.com/soroban-relay-labs/soroban-trace/issues/41)

**Labels:** `enhancement`, `module:budget-rules`, `medium`, `Stellar Wave`

**Problem:** PR checks often want to fail if CPU instructions grow by more than +10%.

**What to do:** Add evaluateRegression(deltas, { maxPercentIncrease }) helper.

**Acceptance criteria:**
- [ ] Flags metrics exceeding percent threshold
- [ ] rules.test.ts covers pass/fail regression

#### [#42 — Support GitHub Actions job summary output for check and diff](https://github.com/soroban-relay-labs/soroban-trace/issues/42)

**Labels:** `enhancement`, `module:budget-rules`, `medium`, `Stellar Wave`

**Problem:** CI runners have no built-in way to write budget tables to GITHUB_STEP_SUMMARY.

**What to do:** Add helper writing markdown report to process.env.GITHUB_STEP_SUMMARY when --github-summary is passed.

**Acceptance criteria:**
- [ ] Writes valid markdown to summary file path
- [ ] Unit test verifies temp file write

#### [#43 — Support checking multiple budget profiles (e.g. mainnet vs testnet)](https://github.com/soroban-relay-labs/soroban-trace/issues/43)

**Labels:** `enhancement`, `module:budget-rules`, `medium`, `Stellar Wave`

**Problem:** Teams may maintain stricter budgets for Mainnet than Testnet.

**What to do:** Support optional profiles map in BudgetConfig and --profile flag.

**Acceptance criteria:**
- [ ] Selected profile overrides defaults
- [ ] rules.test.ts covers profile selection

### Effort: `high` (2)

#### [#44 — Add reusable GitHub Action action.yml for PR budget comments](https://github.com/soroban-relay-labs/soroban-trace/issues/44)

**Labels:** `enhancement`, `module:budget-rules`, `high`, `Stellar Wave`

**Problem:** Downstream Soroban repos must wire CLI commands manually in workflows.

**What to do:** Add composite action.yml running soroban-trace check and exporting pass/report outputs.

**Acceptance criteria:**
- [ ] Action documents inputs and outputs
- [ ] Tested against fixtures/sample-invoke.json

#### [#45 — Add historical budget trend tracker (JSONL append & sparkline report)](https://github.com/soroban-relay-labs/soroban-trace/issues/45)

**Labels:** `enhancement`, `module:budget-rules`, `high`, `Stellar Wave`

**Problem:** No way to track resource trends across releases.

**What to do:** Add src/budget/history.ts appending timestamped ResourceSummary records and computing rolling averages.

**Acceptance criteria:**
- [ ] Appends and reads JSONL entries safely
- [ ] Unit tests cover trend aggregation

---

## Module 4 — CLI & Formatters

### Effort: `trivial` (9)

#### [#46 — Add --version flag reading package.json](https://github.com/soroban-relay-labs/soroban-trace/issues/46)

**Labels:** `enhancement`, `module:cli`, `trivial`, `Stellar Wave`, `good first issue`

**Problem:** src/cli/index.ts supports --help but lacks --version.

**What to do:** Read package.json version and print it on --version / -v.

**Acceptance criteria:**
- [ ] soroban-trace --version matches package.json
- [ ] CLI test verifies output

#### [#47 — Support reading XDR from stdin with '-'](https://github.com/soroban-relay-labs/soroban-trace/issues/47)

**Labels:** `enhancement`, `module:cli`, `trivial`, `Stellar Wave`

**Problem:** decode/simulate/check in src/cli/index.ts only read literal strings or files.

**What to do:** Read process.stdin when <xdr-or-file> is '-'.

**Acceptance criteria:**
- [ ] echo $XDR | node dist/cli/index.js decode - works
- [ ] CLI test covers stdin

#### [#48 — Add --out <file> flag to write decode/simulate/check output to disk](https://github.com/soroban-relay-labs/soroban-trace/issues/48)

**Labels:** `enhancement`, `module:cli`, `trivial`, `Stellar Wave`

**Problem:** Users must shell-redirect stdout to save JSON reports.

**What to do:** Add --out <path> support in src/cli/index.ts.

**Acceptance criteria:**
- [ ] --out writes formatted output cleanly
- [ ] CLI test verifies file output

#### [#49 — Add fixtures command listing bundled sample XDR files](https://github.com/soroban-relay-labs/soroban-trace/issues/49)

**Labels:** `enhancement`, `module:cli`, `trivial`, `Stellar Wave`

**Problem:** Users must inspect fixtures/ manually to discover sample envelopes.

**What to do:** Add soroban-trace fixtures command printing fixture paths and descriptions.

**Acceptance criteria:**
- [ ] Lists sample-invoke.json and soroban-budget.example.json
- [ ] CLI test passes

#### [#50 — Support --format markdown and text on diff command](https://github.com/soroban-relay-labs/soroban-trace/issues/50)

**Labels:** `enhancement`, `module:cli`, `trivial`, `Stellar Wave`

**Problem:** diff command in src/cli/index.ts only prints JSON.

**What to do:** Wire --format flag on diff using formatDiffReport.

**Acceptance criteria:**
- [ ] diff --format markdown outputs table
- [ ] CLI test verifies output

#### [#51 — Reject missing flag values (e.g. --network with no argument)](https://github.com/soroban-relay-labs/soroban-trace/issues/51)

**Labels:** `bug`, `module:cli`, `trivial`, `Stellar Wave`

**Problem:** getFlag in src/cli/index.ts returns undefined silently if a flag is last.

**What to do:** Throw clear usage error with exit code 2 when required flag value is missing.

**Acceptance criteria:**
- [ ] Missing flag value exits with code 2
- [ ] CLI test covers missing value

#### [#52 — Add --force guard on init command to avoid overwriting budget config](https://github.com/soroban-relay-labs/soroban-trace/issues/52)

**Labels:** `enhancement`, `module:cli`, `trivial`, `Stellar Wave`

**Problem:** init in src/cli/index.ts overwrites existing soroban-budget.json silently.

**What to do:** Refuse overwrite unless --force is passed.

**Acceptance criteria:**
- [ ] Existing file preserved without --force
- [ ] CLI test covers both paths

#### [#53 — Add shell completion command (bash/zsh/fish/powershell)](https://github.com/soroban-relay-labs/soroban-trace/issues/53)

**Labels:** `enhancement`, `module:cli`, `trivial`, `Stellar Wave`

**Problem:** CLI users have no completion script generator.

**What to do:** Add soroban-trace completion <shell> subcommand.

**Acceptance criteria:**
- [ ] Outputs completion scripts listing all subcommands
- [ ] Unit test checks output

#### [#54 — Support NO_COLOR and ANSI color highlighting in text output](https://github.com/soroban-relay-labs/soroban-trace/issues/54)

**Labels:** `enhancement`, `module:cli`, `trivial`, `Stellar Wave`

**Problem:** Text output uses plain ASCII with no optional color clarity.

**What to do:** Add tiny ANSI color helper respecting NO_COLOR env var.

**Acceptance criteria:**
- [ ] Colors disabled when NO_COLOR=1
- [ ] Unit test covers color toggle

### Effort: `medium` (4)

#### [#55 — Add CLI integration tests under src/cli/index.test.ts](https://github.com/soroban-relay-labs/soroban-trace/issues/55)

**Labels:** `enhancement`, `module:cli`, `medium`, `Stellar Wave`

**Problem:** src/cli/index.ts has zero automated tests.

**What to do:** Create src/cli/index.test.ts exercising decode, check, diff, init, and error exit codes via spawnSync.

**Acceptance criteria:**
- [ ] All CLI commands tested offline
- [ ] npm test runs CLI tests

#### [#56 — Add watch mode (--watch) for re-checking XDR fixtures on change](https://github.com/soroban-relay-labs/soroban-trace/issues/56)

**Labels:** `enhancement`, `module:cli`, `medium`, `Stellar Wave`

**Problem:** Local contract iteration requires re-running check manually.

**What to do:** Implement fs.watch loop for check command.

**Acceptance criteria:**
- [ ] Re-runs check on file change
- [ ] Exits cleanly on SIGINT

#### [#57 — Add check-sim command combining simulate + check in one step](https://github.com/soroban-relay-labs/soroban-trace/issues/57)

**Labels:** `enhancement`, `module:cli`, `medium`, `Stellar Wave`

**Problem:** Users must pipe simulate JSON to check manually.

**What to do:** Add soroban-trace check-sim <xdr> --budget <file> --rpc-url <url>.

**Acceptance criteria:**
- [ ] Runs simulation then budget evaluation
- [ ] Exit code 1 on violation

#### [#58 — Support --config-dir / env var defaults for network and RPC URL](https://github.com/soroban-relay-labs/soroban-trace/issues/58)

**Labels:** `enhancement`, `module:cli`, `medium`, `Stellar Wave`

**Problem:** Repeated --network and --rpc-url flags are verbose.

**What to do:** Read SOROBAN_TRACE_NETWORK and SOROBAN_RPC_URL env vars as fallbacks.

**Acceptance criteria:**
- [ ] Explicit CLI flag overrides env var
- [ ] Documented in docs/configuration.md

### Effort: `high` (2)

#### [#59 — Add interactive HTML single-file trace report exporter](https://github.com/soroban-relay-labs/soroban-trace/issues/59)

**Labels:** `enhancement`, `module:cli`, `high`, `Stellar Wave`

**Problem:** Teams sharing traces with reviewers often want a visual self-contained HTML artifact.

**What to do:** Add --format html generating a zero-dependency HTML report from DecodedEnvelope.

**Acceptance criteria:**
- [ ] Opens offline with no external CDN assets
- [ ] Unit tests verify escaped HTML output

#### [#60 — Add MCP / JSON-RPC stdio tool server mode for IDE & agent integration](https://github.com/soroban-relay-labs/soroban-trace/issues/60)

**Labels:** `enhancement`, `module:cli`, `high`, `Stellar Wave`

**Problem:** No machine-discoverable tool server exposes decode/check to IDEs.

**What to do:** Add src/cli/stdio.ts exposing decode and check over newline-delimited JSON-RPC.

**Acceptance criteria:**
- [ ] Handles initialize, decode, and check requests
- [ ] Unit tests cover framing

---

## Module 5 — Fixtures, Docs & DX

### Effort: `trivial` (9)

#### [#61 — Add classic payment XDR fixture in fixtures/](https://github.com/soroban-relay-labs/soroban-trace/issues/61)

**Labels:** `enhancement`, `module:docs-dx`, `trivial`, `Stellar Wave`, `good first issue`

**Problem:** fixtures/ only contains sample-invoke.json.

**What to do:** Extend scripts/generate-fixtures.mjs to emit fixtures/sample-payment.json.

**Acceptance criteria:**
- [ ] Fixture passes decodeEnvelope
- [ ] Listed in README or docs/modules/docs-dx.md

#### [#62 — Add fee-bump XDR fixture in fixtures/](https://github.com/soroban-relay-labs/soroban-trace/issues/62)

**Labels:** `enhancement`, `module:docs-dx`, `trivial`, `Stellar Wave`

**Problem:** No fee-bump envelope fixture exists for testing.

**What to do:** Generate fixtures/sample-fee-bump.json in scripts/generate-fixtures.mjs.

**Acceptance criteria:**
- [ ] Fixture decodes cleanly
- [ ] npm run docs:check passes

#### [#63 — Add ESLint configuration across src/ and scripts/](https://github.com/soroban-relay-labs/soroban-trace/issues/63)

**Labels:** `enhancement`, `module:docs-dx`, `trivial`, `Stellar Wave`

**Problem:** scripts/lint.mjs only checks conflict markers and JSON parsing.

**What to do:** Add ESLint config and run it from npm run lint.

**Acceptance criteria:**
- [ ] Zero ESLint errors
- [ ] CI remains green

#### [#64 — Add Prettier formatting check to CI](https://github.com/soroban-relay-labs/soroban-trace/issues/64)

**Labels:** `enhancement`, `module:docs-dx`, `trivial`, `Stellar Wave`

**Problem:** Repository has no formatting check for TS/JS/MD files.

**What to do:** Add .prettierrc.json and npm run format:check.

**Acceptance criteria:**
- [ ] All files pass format:check
- [ ] CI stays green

#### [#65 — Document exit codes (0, 1, 2) in docs/modules/cli.md](https://github.com/soroban-relay-labs/soroban-trace/issues/65)

**Labels:** `enhancement`, `module:docs-dx`, `trivial`, `Stellar Wave`

**Problem:** docs/modules/cli.md only lists command names.

**What to do:** Add exit code table and examples for CI pipelines.

**Acceptance criteria:**
- [ ] Exit codes match src/cli/index.ts
- [ ] npm run docs:check passes

#### [#66 — Add troubleshooting entry for Node version < 20](https://github.com/soroban-relay-labs/soroban-trace/issues/66)

**Labels:** `enhancement`, `module:docs-dx`, `trivial`, `Stellar Wave`

**Problem:** docs/troubleshooting.md does not note Node >= 20 engine requirement.

**What to do:** Add engine check guidance to docs/troubleshooting.md and scripts/setup.mjs.

**Acceptance criteria:**
- [ ] setup.mjs prints clear error on Node < 20
- [ ] docs updated

#### [#67 — Add CONTRIBUTING note on regenerating fixtures with npm run generate:fixtures](https://github.com/soroban-relay-labs/soroban-trace/issues/67)

**Labels:** `enhancement`, `module:docs-dx`, `trivial`, `Stellar Wave`

**Problem:** Contributors modifying fixtures may edit base64 by hand.

**What to do:** Document fixture regeneration command in CONTRIBUTING.md.

**Acceptance criteria:**
- [ ] Mentions npm run generate:fixtures
- [ ] docs:check passes

#### [#68 — Add badge for npm package readiness and Node version in README.md](https://github.com/soroban-relay-labs/soroban-trace/issues/68)

**Labels:** `enhancement`, `module:docs-dx`, `trivial`, `Stellar Wave`

**Problem:** README.md lacks Node >= 20 badge.

**What to do:** Add Node version badge matching package.json engines.

**Acceptance criteria:**
- [ ] Badge matches engines.node
- [ ] docs:check passes

#### [#69 — Add CODEOWNERS mapping the 5 modules](https://github.com/soroban-relay-labs/soroban-trace/issues/69)

**Labels:** `enhancement`, `module:docs-dx`, `trivial`, `Stellar Wave`

**Problem:** No .github/CODEOWNERS file exists.

**What to do:** Add .github/CODEOWNERS aligned with .github/labeler.yml.

**Acceptance criteria:**
- [ ] All 5 module globs present
- [ ] Valid syntax

### Effort: `medium` (4)

#### [#70 — Add CI workflow guide for using soroban-trace in external Soroban repos](https://github.com/soroban-relay-labs/soroban-trace/issues/70)

**Labels:** `enhancement`, `module:docs-dx`, `medium`, `Stellar Wave`

**Problem:** No copy-paste GitHub Actions recipe exists in docs/.

**What to do:** Write docs/ci-recipe.md showing PR budget checks with Markdown report output.

**Acceptance criteria:**
- [ ] Recipe uses real CLI flags
- [ ] Linked from docs/README.md

#### [#71 — Add test coverage reporting with node --test --experimental-test-coverage](https://github.com/soroban-relay-labs/soroban-trace/issues/71)

**Labels:** `enhancement`, `module:docs-dx`, `medium`, `Stellar Wave`

**Problem:** CI does not display test coverage metrics.

**What to do:** Add npm run test:coverage and document it in CONTRIBUTING.md.

**Acceptance criteria:**
- [ ] Outputs per-file coverage summary
- [ ] npm test stays fast

#### [#72 — Add docs verification check for code-block CLI flags](https://github.com/soroban-relay-labs/soroban-trace/issues/72)

**Labels:** `enhancement`, `module:docs-dx`, `medium`, `Stellar Wave`

**Problem:** docs/ examples could drift from src/cli/index.ts flags.

**What to do:** Add script validating documented CLI subcommands exist in src/cli/index.ts.

**Acceptance criteria:**
- [ ] Fails if doc references unknown command
- [ ] Wired into npm run docs:check

#### [#73 — Add benchmark script measuring decodeEnvelope throughput](https://github.com/soroban-relay-labs/soroban-trace/issues/73)

**Labels:** `enhancement`, `module:docs-dx`, `medium`, `Stellar Wave`

**Problem:** No performance benchmark tracks large XDR envelope decoding.

**What to do:** Add scripts/bench.mjs decoding sample-invoke.json 1,000 times.

**Acceptance criteria:**
- [ ] Reports ops/sec and avg ms
- [ ] Runs cleanly offline

### Effort: `high` (2)

#### [#74 — Add npm publish release workflow with provenance and tarball smoke test](https://github.com/soroban-relay-labs/soroban-trace/issues/74)

**Labels:** `enhancement`, `module:docs-dx`, `high`, `Stellar Wave`

**Problem:** No automated release workflow publishes @soroban-relay-labs/soroban-trace.

**What to do:** Add .github/workflows/release.yml triggered on v*.*.* tags.

**Acceptance criteria:**
- [ ] Dry-run verifies dist/ and fixtures/ included
- [ ] Uses --provenance

#### [#75 — Build and deploy static documentation site via GitHub Pages](https://github.com/soroban-relay-labs/soroban-trace/issues/75)

**Labels:** `enhancement`, `module:docs-dx`, `high`, `Stellar Wave`

**Problem:** docs/ is plain Markdown without a browsable site.

**What to do:** Add static site build check in docs.yml and Pages deploy on main.

**Acceptance criteria:**
- [ ] Site builds cleanly in CI
- [ ] All module pages linked
