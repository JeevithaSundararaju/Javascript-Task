
function studentGradeCalculator(marks) {

    let total = 0;
    for (let m of marks) {
        total += m;
    }


    let average = total / marks.length;


    let grade;
    if (average >= 90) {
        grade = "A";
    } else if (average >= 75) {
        grade = "B";
    } else if (average >= 50) {
        grade = "C";
    } else {
        grade = "F";
    }


    console.log("Total Marks: " + total);
    console.log("Average Marks: " + average.toFixed(2));
    console.log("Grade: " + grade);
}


let marks = [85, 92, 78, 88, 95];
studentGradeCalculator(marks);
