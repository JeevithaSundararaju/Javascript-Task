
let storedUsername = "Jeevitha";
let storedPassword = "12345";
let username = prompt("Enter your username:");
let password = prompt("Enter your password:");
if (username === storedUsername && password === storedPassword) {
    console.log("Login successful!");
} else {
    console.log("Invalid credentials!");
}
