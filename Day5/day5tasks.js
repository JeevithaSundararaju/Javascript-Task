// JS 53
function greet() {
    console.log("Hello, World!");
}
greet();

// JS54

function cube(num) {
    return num * num * num;
}
let result = cube(5);
console.log("Cube : ", result);

// JS55
function evenOdd(num) {
    if (num % 2 === 0) {
        console.log(num, "is Even Number");
    } else {
        console.log(num, "is Odd Number");
    }
}
evenOdd(10);
evenOdd(7);

// JS56

function factorial(num) {
    let result = 1;
    for (let i = 1; i <= num; i++) {
        result *= i;

    }
    return result;

}
console.log("Factorial of 5 = " + factorial(5));

// JS57
let add = (a, b) => a + b;
console.log(`sum is ${add(5, 7)}`);

// JS58
function largestNumbers(a, b, c) {
    let largest;
    if (a >= b && a >= c) {
        largest = a;
    } else if (b >= a && b >= c) {
        largest = b;
    } else {
        largest = c;
    }
    return largest;
}
console.log("Largest Number is: " + largestNumbers(100, 50, 100));

// JS59

function isPalindrome(str) {
    str = str.toLowerCase().replace(/\s+/g, '');
    let reversed = "";
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }
    return str === reversed;
}
console.log(isPalindrome("madam"));
console.log(isPalindrome("Jeevitha"));


// JS60

function celsiusToFahrenheit(celsius) {
    let fahrenheit = (celsius * 9 / 5) + 32;
    return fahrenheit;

}
let c = 25;
console.log(c + "°C = " + celsiusToFahrenheit(c) + "°F");


// JS61

function sInterest(amt, rate, time) {
    let balance = (amt * rate * time) / 100;
    return balance;

}
let amt = 1000;
let rate = 5;
let time = 2;
console.log("Simple Interest = Rs " + sInterest(amt, rate, time));

// JS62
function reverseArray(arr) {
    return arr.reverse();
}


let numbers = [1, 2, 3, 4, 5];
console.log(reverseArray(numbers));
// JS63
function vowels(str) {
    let vowels = "aeiouAEIOU";
    let count = 0;
    for (let char of str) {
        if (vowels.includes(char)) {
            count++;


        }
    }
    return count;

}
let text = "Bridal Makeup Luxury Package";
console.log("Number of vowels:", vowels(text));

// JS64

const doubleArray = (arr) => arr.map(num => num * 2);
let number = [1, 2, 3, 4, 5];
console.log(doubleArray(number));

//JS65

function executeCallback(callback) {
    console.log("Before calling the callback...");
    callback();
    console.log("After calling the callback...");
}


executeCallback(() => {
    console.log("Hello, this is the callback function!");
});
