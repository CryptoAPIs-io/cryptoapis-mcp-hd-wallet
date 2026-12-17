import { test } from "node:test";
import assert from "node:assert/strict";

import { HdWalletDataEvmToolSchema } from "../dist/tools/evm/schema.js";
import { HdWalletDataUtxoToolSchema } from "../dist/tools/utxo/schema.js";

test("evm value describes whole native coins, not wei", () => {
    assert.strictEqual(
        HdWalletDataEvmToolSchema.shape.value.description,
        'Amount in whole native coins, not wei, e.g. "0.001" for 0.001 ETH (required for prepare-transaction)'
    );
});

test("utxo recipients describes amount in the chain's main denomination", () => {
    assert.strictEqual(
        HdWalletDataUtxoToolSchema.shape.recipients.description,
        'Recipients as {address, amount} objects, amount in the chain\'s main denomination, e.g. "0.001" for 0.001 BTC (required for prepare-transaction)'
    );
});

test("no touched field description names a smallest unit outside the named exceptions", () => {
    const forbidden = /smallest unit|in wei\b|in drops\b|in sun for native|base units for trc20/i;
    const schemas = [
        ["evm", HdWalletDataEvmToolSchema],
        ["utxo", HdWalletDataUtxoToolSchema],
    ];
    for (const [schemaName, schema] of schemas) {
        for (const [name, field] of Object.entries(schema.shape)) {
            const description = field.description;
            assert.ok(
                !forbidden.test(description ?? ""),
                `${schemaName} ${name} description should not name a smallest unit: "${description}"`
            );
        }
    }
});
