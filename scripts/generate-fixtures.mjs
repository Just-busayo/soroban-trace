import fs from "node:fs";
import path from "node:path";
import { Account, Address, BASE_FEE, Contract, Keypair, Memo, Networks, TransactionBuilder, nativeToScVal } from "@stellar/stellar-sdk";

const kp = Keypair.fromPublicKey("GBBD47IF6LWK7P7MDEVSCWR7DPUWV3NY3DTQEVFL4NAT4AQH3ZLLFLA5");
const account = new Account(kp.publicKey(), "100");
const contractId = "CDLZFC3SYJYDZT7K67VZ75HPJVIEUVNIXF47ZG2FB2RMQQVU2HHGCYSC";
const contract = new Contract(contractId);

const tx = new TransactionBuilder(account, {
  fee: BASE_FEE,
  networkPassphrase: Networks.TESTNET,
})
  .addOperation(
    contract.call(
      "transfer",
      new Address(kp.publicKey()).toScVal(),
      new Address(kp.publicKey()).toScVal(),
      nativeToScVal(25_000_000n, { type: "i128" }),
    ),
  )
  .addMemo(Memo.text("sample-trace"))
  .setTimeout(60)
  .build();

const out = {
  description: "Sample Soroban SAC transfer invokeHostFunction transaction (Testnet passphrase, unsigned fixture)",
  network: "testnet",
  contractId,
  envelopeXdr: tx.toXDR(),
};

fs.mkdirSync("fixtures", { recursive: true });
fs.writeFileSync(path.join("fixtures", "sample-invoke.json"), JSON.stringify(out, null, 2) + "\n", "utf-8");
console.log("Generated fixtures/sample-invoke.json");
