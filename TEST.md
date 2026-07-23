# Test Scenarios — Shopping Cart

How to run: edit the `cart` and `isMember` values at the top of `cart.js`, run `node cart.js`, then fill in the **Actual** section. Restore the default data after testing.

Default configuration:

```js
const TAX = 0.08;
let isMember = true;
let cart = [
    {name: "Shirt", price: 20.00, quantity: 2},
    {name: "Pants", price: 35.00, quantity: 1},
    {name: "Hat",   price: 15.00, quantity: 3}
];
```

---

### Scenario 1 — Non-member (no discount)

**Purpose:** verify the formula when discount = 0, tax applied to the full subtotal.

**Input:**

```js
let isMember = false;
// cart unchanged
```

**Expected:**

```
Subtotal: $120.00
Discount: -$0.00
Tax: +$9.60
Total: $129.60
```

**Actual:**

```
Subtotal: $120.00
Discount: -$0.00
Tax: +$9.60
Total: $129.60
```

---

### Scenario 2 — Member discount

**Purpose:** verify calculation order — discount applied first, tax computed on the discounted amount.

**Input:**

```js
let isMember = true;
// cart unchanged
```

**Expected:**

```
Subtotal: $120.00
Discount: -$24.00
Tax: +$7.68
Total: $103.68
```

**Actual:**

```
Subtotal: $120.00
Discount: -$24.00
Tax: +$7.68
Total: $103.68
```

**Note:** if tax were applied to the subtotal instead of the discounted amount, Total would be $105.60 — this is the logic bug from the warm-up exercise.

---

### Scenario 3 — Empty cart

**Purpose:** the program should not crash when there are no items.

**Input:**

```js
let cart = [];
```

**Expected:**

```
Subtotal: $0.00
Discount: -$0.00
Tax: +$0.00
Total: $0.00
```

No warnings printed.

**Actual:**

```
Subtotal: $0.00
Discount: -$0.00
Tax: +$0.00
Total: $0.00
```

---

### Scenario 4 — Price is not a number

**Purpose:** validation catches the wrong type; the invalid item is skipped while the program continues.

**Input:**

```js
let isMember = true;
let cart = [
    {name: "Shirt", price: "abc", quantity: 2},
    {name: "Pants", price: 35.00, quantity: 1}
];
```

**Expected:**

```
Invalid price for: Shirt
Subtotal: $35.00
Discount: -$7.00
Tax: +$2.24
Total: $30.24
```

**Actual:**

```
Invalid item price: Shirt
Subtotal: $35.00
Discount: -$7.00
Tax: +$2.24
Total: $30.24
```

---

### Scenario 5 — Empty name

**Purpose:** name validation works; this scenario is also what exposes the `cosole.log` typo.

**Input:**

```js
let isMember = true;
let cart = [
    {name: "",    price: 20.00, quantity: 1},
    {name: "Hat", price: 15.00, quantity: 2}
];
```

**Expected:**

```
Invalid item name
Subtotal: $30.00
Discount: -$6.00
Tax: +$1.92
Total: $25.92
```

**Actual:**

```
Invalid item name
Subtotal: $30.00
Discount: -$6.00
Tax: +$1.92
Total: $25.92
```

---

### Scenario 6 — Floating point precision

**Purpose:** verify `.toFixed(2)` handles JavaScript's floating point rounding.

**Input:**

```js
let isMember = true;
let cart = [
    {name: "Coffee", price: 19.99, quantity: 3}
];
```

**Expected:**

```
Subtotal: $59.97
Discount: -$11.99
Tax: +$3.84
Total: $51.82
```

**Actual:**

```
Subtotal: $59.97
Discount: -$11.99
Tax: +$3.84
Total: $51.81
```