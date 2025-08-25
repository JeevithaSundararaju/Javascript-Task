// 
let number = 20;

if (number === 20) {
    console.log("The number is positive")
}
// 
let age = 17;

if (age >= 18) {
    console.log("person is an adult");

} else {
    console.log("person is not an adult")
}
// 


let num = 13;
if (num % 2 == 0) {
    console.log("Even number")

} else {
    console.log("Odd number")
}
// 
let mark = 76;
if (mark >= 90) {
    console.log("Grade A");

} else if (mark >= 80) {
    console.log("Grade B");

} else if (mark >= 70) {
    console.log("Grade C");

} else if (mark >= 50) {
    console.log("Grade D");

} else if (mark < 50) {
    console.log("Grade F");

}

//  
let Age1 = 28;
if (Age1 >= 18) {
    console.log("a person is eligible for a driver's license");
}
// 
let day = "Saturday";

switch (day) {
    case "Monday":
        console.log("Start of the week!");

        break;
    case "Friday":
        console.log("Weekend is near!");

        break;
    case "Sunday":
        console.log("It's a holiday!");

        break;
    case "Saturday":
        console.log("Close to weekend!");

        break;


    default:
        console.log("It's a normal day.");
}

// 
let isLoggedIn = false;
let isAdmin = true;
if (isLoggedIn) {
    if (isAdmin) {
        console.log("Welcome, Admin!");
    } else {
        console.log("Access granted, but you are not an admin.");
    }

} else {
    console.log("Please log in to continue.");
}

// 
let seniorCitizen = 65;
let Eligibility = (seniorCitizen >= 60) ? "eligible for a senior citizen discount." : "eligible for a senior citizen discount.";

console.log(Eligibility);

// 
let username = "Jeevitha";
let isLogged = true;

if (username && isLogged) {
    console.log("User is logged in");
} else {
    console.log("User is not logged in");
}
// 

let userName1 = "Jeevitha"
let email = "example@gmail.com";
if (userName1 || email) {
    console.log("Username or email is provided");
} else {
    console.log("Please provide a username or email");
}

//
let isLoggedIn1 = false;

if (!isLoggedIn1) {
    console.log("User is not logged in");
} else {
    console.log("User is logged in");
}
// 
let year = 2025;
if (year % 4 == 0) {
    console.log(" 2025 is a leap year")
} else {
    console.log(" 2025 is not a leap year")
}

// 
let password = "mypassword123"; 

if (password.length >= 8) {
    console.log("Password is valid");
} else {
    console.log("Password must be at least 8 characters long");
}


