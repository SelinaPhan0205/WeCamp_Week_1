// Data Structure
const TAX = 0.08;
let isMember = true;

let cart = [
    {name : "Shirt", price: 20.00, quantity: 2},
    {name : "Pants", price: 35.00, quantity: 1},
    {name : "Hat", price: 15.00, quantity: 3}
]

let total = 0;
let subtotal = 0;

for (let i = 0; i < cart.length; i++) {
    let item = cart[i];

    // Validation
    if (typeof item.name !== "string" || item.name === "") {
        console.log("Invalid item name");
        continue;
    }

    if (typeof item.price !== "number" || item.price <= 0 || isNaN(item.price)) {
        console.log("Invalid item price: " + item.name);
        continue;
    }

    if (typeof item.quantity !== "number" || isNaN(item.quantity) || item.quantity <= 0 || !Number.isInteger(item.quantity)) {
        console.log("Invalid item quantity: " + item.name);
        continue;
    }

    subtotal += item.price * item.quantity;
}

// Discount Calculation
let discount = 0;
if (isMember === true) {
    discount = 0.2;
}

// Total Calculation
let discountAmount = subtotal * discount;
let afterDiscount = subtotal - discountAmount;
let taxAmount = afterDiscount * TAX;
total = afterDiscount + taxAmount;

// Output
console.log("Subtotal: $" + subtotal.toFixed(2));
console.log("Discount: -$" + discountAmount.toFixed(2));
console.log("Tax: +$" + taxAmount.toFixed(2));
console.log("Total: $" + total.toFixed(2));