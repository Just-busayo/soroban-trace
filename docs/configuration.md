# Configuration

`soroban-budget.json` is loaded by `loadBudgetConfig()` (`src/budget/rules.ts`):

```json
{
  "name": "my-contract-budget",
  "maxCpuInstructions": 100000000,
  "maxReadBytes": 131072,
  "maxWriteBytes": 65536,
  "maxResourceFee": "5000000",
  "maxReadOnlyKeys": 20,
  "maxReadWriteKeys": 10,
  "perContract": {
    "CDLZFC3SYJYDZT7K67VZ75HPJVIEUVNIXF47ZG2FB2RMQQVU2HHGCYSC": {
      "maxCpuInstructions": 50000000
    }
  }
}
```
