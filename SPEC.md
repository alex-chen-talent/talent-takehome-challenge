# Take-home: Senior Infra Engineer

## Task
Implement `solve(input)` in `index.js`.

Given an array of trade objects `{ pair, side, price, amount }`, return an object:

```js
{ volume: <sum of price*amount>, buyVolume: <sum where side === "buy">, pairs: [...unique pairs] }
```

Edge cases:
- empty array -> `{ volume: 0, buyVolume: 0, pairs: [] }`
- ignore entries with non-finite price/amount

Timebox: 60 minutes. When done, reply to the recruiter email with a diff, or open a PR
from your own fork of this repository.
