// Data Structure
const TAX = 0.08;
let isMember = true;

let cart = [
    {name : "Shirt", price: 20.00, quantity: 2},
    {name : "Pants", price: 35.00, quantity: 1},
    {name : "Hat", price: 15.00, quantity: 3}
]

let total = 0;

for (let i = 0; i < cart.length; i++) {
    let item = cart[i];

    // Validation
    if (typeof item.name !== "string" || item.name === "") {
        cosole.log("Invalid item name");
        continue;
    }

    if (typeof item.price !== "number" || item.price < 0 || isNaN(item.price)) {
        console.log("Invalid item price");
        continue;
    }

    if (typeof item.quantity !== "number" || isNaN(item.quantity) || item.quantity < 0) {
        console.log("Invalid item quantity");
        continue;
    }
}