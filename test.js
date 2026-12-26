const assert = require("assert");
const { solve } = require("./index");

const out = solve([
  { pair: "BTC/USDT", side: "buy", price: 100, amount: 2 },
  { pair: "ETH/USDT", side: "sell", price: 10, amount: 3 },
]);
assert.strictEqual(out.volume, 230);
assert.strictEqual(out.buyVolume, 200);
assert.deepStrictEqual(out.pairs.sort(), ["BTC/USDT", "ETH/USDT"]);
console.log("all tests passed");
