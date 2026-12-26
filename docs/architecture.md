# Architecture

```mermaid
flowchart LR
  Input["XDR / fixtures/sample-invoke.json"] --> Decoder["module:xdr-decoder"]
  Input --> Sim["module:simulator"]
  Sim --> RPC["Soroban RPC"]
  Decoder --> Budget["module:budget-rules"]
  Sim --> Budget
  Budget --> CLI["module:cli (soroban-trace)"]
```
