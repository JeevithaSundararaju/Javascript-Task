let cartTotal = 120;
let discount = cartTotal>100 ? cartTotal* 0.10 : 0;
let finalPrice = cartTotal-discount;

console.log("Cart Total : ₹" + cartTotal );
console.log("Dicount Applied :"+ discount);
console.log("Final Price :₹"+ finalPrice);