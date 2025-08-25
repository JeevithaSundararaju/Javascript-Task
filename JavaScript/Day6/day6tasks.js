// JS66
let students = ["Arun", "Priya", "Kumar", "Divya", "Sneha"];
console.log(students);

// JS67
let employees = ["Arun", "Priya", "Kumar", "Divya", "Sneha"];
employees.push("Vignesh");
console.log(employees);

// JS68
let students1 = ["Arun", "Priya", "Kumar", "Divya", "Sneha", "Vignesh"];
let removedStudent = students1.pop();
console.log("Removed Student:", removedStudent);
console.log("Updated Student List:", students1);
//JS69
let students2 = ["Arun", "Priya", "Kumar", "Divya", "Sneha"];
let upperCaseNames = students2.map(name => name.toUpperCase());
console.log("Original List:", students2);
console.log("Uppercase List:", upperCaseNames);
// JS70
let students3 = ["Arun", "Priya", "Kumar", "Divya", "Sneha", "Anitha"];
let aStudents = students3.filter(name => name.startsWith("A"));
console.log("Students starting with A:", aStudents);

// JS71

let students4 = ["Arun", "Priya", "Kumar", "Divya", "Sneha"];

students4.forEach(name => {
    console.log(name);
});

// JS72

let book = {
    title: "JavaScript Basics",
    author: "John Smith",
    price: 499
};

console.log("Title:", book.title);
console.log("Author:", book.author);
console.log("Price: Rs", book.price);

// JS73

let book1 = {
    title: "JavaScript Basics",
    author: "John Smith",
    price: 499
};


let keys = Object.keys(book1);


console.log("Book Properties:", keys);
// JS74

let book2 = {
    title: "JavaScript",
    author: "John Smith",
    price: 499
};

let values = Object.values(book2);

console.log("Book Values:", values);

// JS75

let book3 = {
    title: "JavaScript Basics",
    author: "John Smith",
    price: 499
};

book.genre = "Programming";

console.log(book3);

// JS76

let book4 = {
    title: "JavaScript Basics",
    author: "John Smith",
    price: 499,
    genre: "Programming"
};

delete book.price;

console.log(book4);

// JS77

let book5 = {
    title: "JavaScript Basics",
    author: "John Smith",
    genre: "Programming"
};

let publisher = {
    name: "TechPress",
    year: 2023
};

Object.assign(book5, publisher);

console.log("Book with Publisher:", book5);
// JS78

let book6 = {
    title: "JavaScript Basics",
    author: "John Smith",
    genre: "Programming",
    publisher: "TechPress"
};
let entries = Object.entries(book6);

console.log(entries);




