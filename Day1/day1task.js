// js1
let display = "Hello, JavaScript!";
console.log(display);
// JS2
var name = "Jeevitha Sundararaju";
let salary = 35000;
const additional = null;

console.log("Name: ", name);
console.log("Salary: ", salary);
console.log("Additional: ", additional);

// JS4
let name1 = "Jeevitha Sundararaju";
console.log(typeof name1);
let salary1 = 35000;
console.log(typeof salary1);
let isOnline1 = true;
console.log(typeof isOnline1);

// JS5
let student = {
    name: "Jeevitha",
    age: 30,
    isavailable: true
};
console.log(student.name);
console.log(student.age);
console.log(student.isavailable);

// JS6

let color = ["red", "green", "yellow", "blue"]
console.log(color);

// JS7
console.log("String value 100 convert into Int:", parseInt("100"));
console.log("Int value 100 convert into String:", (100).toString());

// JS8

function isEven(number) {
    return number % 2 === 0;
}

console.log(isEven(4));
console.log(isEven(7));

// JS9
var count = null;
var discount;
console.log(typeof count);
console.log(typeof discount);

// JS10

let id1 = Symbol("ID1");
let id2 = Symbol("ID2");
console.log(id1);
console.log(id2);
console.log("comparision:", id1 === id2);

//JS11
let mobilenumber = BigInt(1234567890);
console.log("The type of mobile number is:", typeof mobilenumber);

// js12
function numberis(number) {
    if (number % 2 === 0) {
        return "Even";

    }
    else {
        return "odd";

    }
}
console.log(numberis(4));
console.log(numberis(7));

//JS13

let celsius = 30;
let fahrenheit = (celsius * 9 / 5) + 32;
console.log(celsius + "°C is equal to " + fahrenheit + "°F");