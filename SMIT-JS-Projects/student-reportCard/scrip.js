
// Student Details

var studentName = prompt("Enter Student Name:");
var studentClass = prompt("Enter Class:");
var rollNumber = prompt("Enter Roll Number:");

// Examination Details

var subject1 = prompt("Enter First Subject Name:");
var marks1 = prompt("Enter Obtained Marks in " + subject1);

var subject2 = prompt("Enter Second Subject Name:");
var marks2 = prompt("Enter Obtained Marks in " + subject2);

var subject3 = prompt("Enter Third Subject Name:");
var marks3 = prompt("Enter Obtained Marks in " + subject3);

// Total Subjects and Maximum Marks

var totalSubjects = 3;
var totalMarks = 100;
var maximumMarks = totalSubjects * totalMarks;

// Calculate Obtained Marks

var totalObtained = (marks1 * 1) + (marks2 * 1) + (marks3 * 1);

// Calculate Percentage

var percentage = (totalObtained / maximumMarks) * 100;

// Pass or Fail

if (marks1 >= 40 && marks2 >= 40 && marks3 >= 40) {
    var result = "PASS";
}
else {
    var result = "FAIL";
}

// Display Report Card

console.log(" STUDENT REPORT CARD ");

console.log("Student Name: " + studentName);
console.log("Class: " + studentClass);
console.log("Roll Number: " + rollNumber);


console.log("Total Subjects: " + totalSubjects);

console.log(subject1 + ": " + marks1);
console.log(subject2 + ": " + marks2);
console.log(subject3 + ": " + marks3);


console.log("Total Marks Obtained: " + totalObtained);
console.log("Maximum Total Marks: " + maximumMarks);
console.log("Percentage: " + percentage + "%");
console.log("Examination Result: " + result);

