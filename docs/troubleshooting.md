# Troubleshooting

- **`Transaction XDR input cannot be empty`**: Pass a base64 string or path to a `.xdr`/`.json` file containing `envelopeXdr`.
- **`Soroban RPC HTTP 4xx/5xx`**: Verify `--rpc-url` matches the selected network (`testnet`, `mainnet`, or `futurenet`).
- **`Budget config not found`**: Run `node dist/cli/index.js init` to generate `soroban-budget.json`.
