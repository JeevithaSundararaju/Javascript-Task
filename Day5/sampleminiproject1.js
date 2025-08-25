function splitBill(totalAmount,people,tipPercentage =0){
let tipAmount = (totalAmount * tipPercentage)/100;
let finalAmount = totalAmount + tipAmount;
let perPerson = finalAmount / people;
console.log(`Total Bill(with tip): ${finalAmount.toFixed(2)}`);
console.log(`Each person shouls pay : ₹${perPerson.toFixed(2)}`);
}


splitBill(100, 4, 10);
splitBill(200,5);