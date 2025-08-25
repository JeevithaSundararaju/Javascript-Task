let cart = [{ item: "Laptop", price: 1000 },
{ item: "Mouse", price: 50 },
{ item: "Keyboard", price: 70 }
];

function calculateTotal(cartItems) {
    let total = 0;
    for (let item of cartItems) {
        total += item.price;

    }
    return total;

}
console.log("Total Price:", calculateTotal(cart));