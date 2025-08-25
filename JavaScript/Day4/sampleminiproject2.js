let cart = [];
let total = 0;
while (true) {
    let choice = prompt("Enter: add / view / exit").toLowerCase();
    if (choice === "exit") {
        console.log("Thank you for shopping!");
    }
    if (choice === "add") {
        let item = prompt("Enter item name:");
        let price = parseInt(prompt("Enter item price:"));
        if (isNaN(price) || price <= 0) {
            console.log(": Invalid price!");
            continue;
        }
        cart.push({ name: item, price: price });
        total += price;
        console.log(`${item} added for ₹${price}`);
    }
    else if (choice == "view") {
        if (cart.length === 0) {
            console.log("Cart is empty!");
        } else {
            console.log("/n---Your cart ---");
            for (let i = 0; i < cart.length; i++) {
                console.log(`${i = 1}. ${cart[i].name} - ₹${cart[i].price}`);

            } console.log("Total Price : ₹ ", total);
            console.log("-------------------\n");
        }
    }
    else {
        console.log("Invalid optional!");
    }
}