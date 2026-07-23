# Shopping Cart Script

A basic JavaScript exercise: calculate a cart total with typed inputs, item validation, member discount, and tax.

## Run

```bash
node cart.js
```

## How it works

1. Loop through the cart and validate each item (name, price, quantity).
2. Skip invalid items with a warning, sum the rest into a subtotal.
3. Apply the member discount, then compute tax on the discounted amount.
4. Print the breakdown with `.toFixed(2)`.

Order matters: discount is applied **before** tax.

## Configuration

| Variable | Default | Meaning |
|---|---|---|
| `TAX` | `0.08` | Tax rate |
| `isMember` | `true` | Enables the 20% member discount |
| `cart` | 3 items | Array of `{name, price, quantity}` |

## Validation rules

- `name` — non-empty string
- `price` — number, greater than 0
- `quantity` — integer, greater than 0

Invalid items are skipped, not fatal. The program continues with the remaining items.

## Tests

See [TEST.md](TEST.md) for the six scenarios and their expected output.

## Known limitations

- No support for per-item discounts or multiple tax rates.
- Cart data is hard-coded; there is no input from the command line.
- Rounding happens at display time only, so line items may not sum exactly to the total.