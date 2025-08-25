
let students = [
    { name: "Arun", age: 18, marks: 85 },
    { name: "Priya", age: 19, marks: 92 },
    { name: "Kumar", age: 18, marks: 74 },
    { name: "Divya", age: 20, marks: 88 }
];


function displayStudents(students) {
    let totalMarks = 0;

    console.log("Student Records:");
    for (let student of students) {
        console.log(`Name: ${student.name}, Age: ${student.age}, Marks: ${student.marks}`);
        totalMarks += student.marks;
    }

  
    let average = totalMarks / students.length;

   
    console.log("\nClass Average Marks: " + average.toFixed(2));
}


displayStudents(students);
