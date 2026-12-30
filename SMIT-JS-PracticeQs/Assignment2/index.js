// pdf 6
// Math Expressions (Increment & Decrement)

var a = 10;

console.log("The value of a is: " + a);

console.log("The value of ++a is: " + (++a));
console.log("Now the value of a is: " + a);

console.log("The value of a++ is: " + (a++));
console.log("Now the value of a is: " + a);

console.log("The value of --a is: " + (--a));
console.log("Now the value of a is: " + a);

console.log("The value of a-- is: " + (a--));
console.log("Now the value of a is: " + a);

// Explain the output
var a = 2, b = 1;

var result = --a - --b + ++b + b--;

console.log("a is: " + a);
console.log("b is: " + b);
console.log("result is: " + result);
// a is: 1
// b is: 0
// result is: 3

// Take name from user and greet the user
let userName = prompt("Enter your name:");

console.log("Hello " + userName + "! Welcome to our website.");

// Multiplication table
var number = prompt("Enter a number:");

if (number == "") {
    number = 5;
}
else {
    // User ka entered number
}

console.log(number + " x 1 = " + number * 1);
console.log(number + " x 2 = " + number * 2);
console.log(number + " x 3 = " + number * 3);
console.log(number + " x 4 = " + number * 4);
console.log(number + " x 5 = " + number * 5);
console.log(number + " x 6 = " + number * 6);
console.log(number + " x 7 = " + number * 7);
console.log(number + " x 8 = " + number * 8);
console.log(number + " x 9 = " + number * 9);
console.log(number + " x 10 = " + number * 10);

// Student marks and percentage


// Take three subject names
var subject1 = prompt("Enter first subject name:");
var subject2 = prompt("Enter second subject name:");
var subject3 = prompt("Enter third subject name:");

// Total marks
var totalMarks = 100;

// Take obtained marks
var marks1 = Number(prompt("Enter obtained marks in " + subject1));
var marks2 = Number(prompt("Enter obtained marks in " + subject2));
var marks3 = Number(prompt("Enter obtained marks in " + subject3));

// Calculate percentages
var percentage1 = (marks1 / totalMarks) * 100;
var percentage2 = (marks2 / totalMarks) * 100;
var percentage3 = (marks3 / totalMarks) * 100;

// Calculate total
var total = totalMarks * 3;
var obtainedMarks = marks1 + marks2 + marks3;
var percentage = (obtainedMarks / total) * 100;

// Display result in console
console.log("Subject\tTotal Marks\tObtained Marks\tPercentage");

console.log(subject1 + "\t" + totalMarks + "\t\t" + marks1 + "\t\t" + percentage1 + "%");

console.log(subject2 + "\t" + totalMarks + "\t\t" + marks2 + "\t\t" + percentage2 + "%");

console.log(subject3 + "\t" + totalMarks + "\t\t" + marks3 + "\t\t" + percentage3 + "%");

console.log("Total\t" + total + "\t\t" + obtainedMarks + "\t\t" + percentage + "%");


