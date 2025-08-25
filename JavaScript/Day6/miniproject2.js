
let inventory = [
    { name: "Laptop", quantity: 10 },
    { name: "Phone", quantity: 20 },
    { name: "Headphones", quantity: 15 }
];

function displayInventory() {
    console.log("Current Inventory:");
    inventory.forEach(product => {
        console.log(`${product.name} - Quantity: ${product.quantity}`);
    });
    console.log("----------------------");
}


function addProduct(name, quantity) {
    inventory.push({ name, quantity });
    console.log(`${name} added with quantity ${quantity}`);
    displayInventory();
}

function removeProduct(name) {
    let index = inventory.findIndex(product => product.name === name);
    if (index !== -1) {
        console.log(`${inventory[index].name} removed from inventory`);
        inventory.splice(index, 1);
    } else {
        console.log(`Product "${name}" not found in inventory`);
    }
    displayInventory();
}


displayInventory();
addProduct("Tablet", 5);  
removeProduct("Phone");    
