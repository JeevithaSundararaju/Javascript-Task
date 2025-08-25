let product1 = 100;
let product2 = 50;
let product3 = 200;


console.log("Toatl Price : ₹" +
    (product1 + product2 + product3));

    // 
    let a=12;
    numberIs = 12%2 == 0 ? "is Even":"is Odd";

    console.log("The number " + numberIs );

    // 

    let number = 1;

    while(number<=10){

        console.log(number);
        number = number +1;
    }
// 

let userAge = 10;

eligibility = userAge <= 18 ? "is eligible" : "not eligible";

console.log(eligibility);

// 

let A = "120";
let B = "120";
 console.log(A==B);
 console.log (A===B);

//  

let email = "user@gmail.com";
let password = "124";
validity = email !== " && password !==" ? "valid" : "not valid";


console.log(validity);


// 

let walletbalance = 500;
let aftershopping = walletbalance -=200;

console.log("current balance is "+ aftershopping);

// 
let product =5;
stock = (product !== 0) ? "available" : " not available";
console.log(stock);


// 

let num1=100;
let num2 = 210;

if (num1 > num2) {
    console.log(num1 + " is greater than " + num2);
} else {
    console.log(num1 + " is not greater than " + num2);
}

// 
let cartTotal = 120; 
let discount = cartTotal > 50 ? cartTotal * 0.10 : 0;
let finalPrice = cartTotal - discount; 
console.log("Cart Total: ₹" + cartTotal); 
console.log("Discount Applied: ₹" + discount); 
console.log("Final Price to Pay: ₹" + finalPrice);

// 

let email1 = "user@example.com";
let phone1 = "";
let password1 = "12345";

if ((email1 !== "" || phone1 !== "") && password1 !== "") {
    console.log("Login successful");
} else {
    console.log("Please enter email or phone and password");
}

// 

let productPrice = 100; 
let quantity = 2;       

if (quantity >= 2 && quantity % 2 === 0) {
    console.log("Offer applied: Buy 1 Get 1 Free!");
    let totalPrice = (quantity / 2) * productPrice;
    console.log("Total Price: ₹" + totalPrice);
} else {
    console.log("Offer not applied");
    let totalPrice = quantity * productPrice;
    console.log("Total Price: ₹" + totalPrice);
}

// 

let year = 2025; 

if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
    console.log(year + " is a leap year");
} else {
    console.log(year + " is not a leap year");
}







