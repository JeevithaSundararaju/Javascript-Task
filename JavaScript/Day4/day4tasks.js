// JS40
for (let i = 1; i <= 10; i++) {
    console.log("Number:", i)

}

// JS41
for (let i = 2; i <= 20; i++) {
    if (i % 2 == 0) {
        console.log("Even Numbers:", i)
    }
}
// JS42
let countdown = 10;
while (countdown > 0) {
    console.log("count:", countdown);
    countdown--;
}

// JS43
let i = 1;
do {
    console.log(i, "Hello World");
    i++;
} while (i <= 5);

// JS44
let fruits = ["Apple", "Banana", "Grapes", "Strawberry"];
for (let fruit of fruits) {
    console.log(fruit);
}

// JS45

let employee = { name: "Harshan", age: 21, city: "Trichy" };
for (let key in employee) {
    console.log(key, ":", employee[key]);
}

// JS46
let sum = 0;
for (let i = 1; i <= 10; i++) {

    sum += i;
}
console.log("Sum is", sum);

// JS47

let numbers = [10, 45, 54, 89, 56];
let firstGreater = null;
for (let i = 0; i <= numbers.length; i++) {
    if (numbers[i] > 50) {
        firstGreater = numbers[i];
        break;

    }

}

console.log(firstGreater);

// JS48
for (let i = 1; i <= 10; i++) {
    if (i % 3 == 0) {
        continue;
    }
    console.log(i);
}
// JS49

for (let i = 1; i <= 10; i++) {
    console.log(`5 X ${i} = ${5 * i}`);
}

// JS50

let string = "Jeevitha";
let reverse = "";
for (let i = string.length - 1; i >= 0; i--) {
    reverse += string[i];
}
console.log("Original: " + string);
console.log("Reversed: " + reverse);

// JS51

let str = "JavaScript";
let count = 0;

for (let i = 0; i < str.length; i++) {
    let char = str[i].toLowerCase();
    if (char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
        count++;
    }

}

console.log("String: " + str);
console.log("Number of vowels: " + count);

// JS52
let number = [10, 25, 3, 87, 42, 19];
let largest = number[0]; 

for (let i = 1; i < number.length; i++) {
  if (number[i] > largest) {
    largest = number[i];
  }
}

console.log("Numbers: " + number);
console.log("Largest number: " + largest);

