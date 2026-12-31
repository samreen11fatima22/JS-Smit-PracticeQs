// prompt() gives text. Writing * 1 changes it to a number.
// console.log() shows the answer in the Console (press F12).

// ========== PART 1: INPUT AND IF ==========

// Q1
var city = prompt("Enter city");
if (city === "Karachi") {
  console.log("Welcome to city of lights");
}

// Q2
var gender = prompt("Enter gender: male or female");
if (gender === "male") {
  console.log("Good Morning Sir");
}
else if (gender === "female") {
  console.log("Good Morning Ma'am");
}

// Q3
var color = prompt("Signal color: red, yellow or green");
if (color === "red") {
  console.log("Must Stop");
}
else if (color === "yellow") {
  console.log("Ready to move");
}
else if (color === "green") {
  console.log("Move now");
}

// Q4
var fuel = prompt("Fuel in litres") * 1;
if (fuel < 0.25) {
  console.log("Please refill the fuel in your car");
}

// Q5
var a = 4;
if (++a === 5) {
  alert("given condition for variable a is true");
}
var b = 82;
if (b++ === 83) {
  alert("given condition for variable b is true");   // not shown
}
var c = 12;
if (c++ === 13) {
  alert("condition 1 is true");                      // not shown
}
if (c === 13) {
  alert("condition 2 is true");
}
if (++c < 14) {
  alert("condition 3 is true");                      // not shown
}
if (c === 14) {
  alert("condition 4 is true");
}
var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;
if (totalCost === laborCost + materialCost) {
  alert("The cost equals");
}
if (true) {
  alert("True");
}
if (false) {
  alert("False");                                    // not shown
}
if ("car" < "cat") {
  alert("car is smaller than cat");
}

// Q6
var english = prompt("English marks") * 1;
var urdu = prompt("Urdu marks") * 1;
var maths = prompt("Maths marks") * 1;
var total = prompt("Total marks", "300") * 1;
var obtained = english + urdu + maths;
var percentage = obtained / total * 100;
console.log("Marks Sheet");
console.log("Total marks : " + total);
console.log("Marks obtained : " + obtained);
console.log("Percentage : " + percentage + "%");
if (percentage >= 80) {
  console.log("Grade : A-one");
  console.log("Remarks : Excellent");
}
else if (percentage >= 70) {
  console.log("Grade : A");
  console.log("Remarks : Good");
}
else if (percentage >= 60) {
  console.log("Grade : B");
  console.log("Remarks : You need to improve");
}
else {
  console.log("Grade : Fail");
  console.log("Remarks : Sorry");
}

// Q7
var secret = 7;
var guess = prompt("Guess a number from 1 to 10") * 1;
if (guess === secret) {
  console.log("Bingo! Correct answer");
}
else if (guess + 1 === secret) {
  console.log("Close enough to the correct answer");
}

// Q8
var number1 = prompt("Number to check for 3") * 1;
if (number1 % 3 === 0) {
  console.log("Divisible by 3");
}

// Q9
var number2 = prompt("Number to check even or odd") * 1;
if (number2 % 2 === 0) {
  console.log("Even");
}
else {
  console.log("Odd");
}

// Q10
var t = prompt("Temperature") * 1;
if (t > 40) {
  console.log("It is too hot outside.");
}
else if (t > 30) {
  console.log("The Weather today is Normal.");
}
else if (t > 20) {
  console.log("Today's Weather is cool.");
}
else if (t > 10) {
  console.log("OMG! Today's weather is so Cool.");
}

// Q11
var first = prompt("First number") * 1;
var second = prompt("Second number") * 1;
var op = prompt("Operation: + - * / %");
if (op === "+") {
  console.log(first + second);
}
else if (op === "-") {
  console.log(first - second);
}
else if (op === "*") {
  console.log(first * second);
}
else if (op === "/") {
  console.log(first / second);
}
else if (op === "%") {
  console.log(first % second);
}

// ========== PART 2: IF ELSE ==========

// Q1 (type one character only)
var ch = prompt("Type one character");
if (ch >= "0" && ch <= "9") {
  console.log("Number");
}
else if (ch >= "A" && ch <= "Z") {
  console.log("Uppercase letter");
}
else if (ch >= "a" && ch <= "z") {
  console.log("Lowercase letter");
}

// Q2
var x = prompt("First integer") * 1;
var y = prompt("Second integer") * 1;
if (x > y) {
  console.log("Larger is " + x);
}
else if (y > x) {
  console.log("Larger is " + y);
}
else {
  console.log("Both are equal");
}

// Q3
var n = prompt("Any number") * 1;
if (n > 0) {
  console.log("Positive");
}
else if (n < 0) {
  console.log("Negative");
}
else {
  console.log("Zero");
}

// Q4
var letter = prompt("Type one letter");
if (letter === "a" || letter === "e" || letter === "i" || letter === "o" || letter === "u" ||
    letter === "A" || letter === "E" || letter === "I" || letter === "O" || letter === "U") {
  console.log(true);
}
else {
  console.log(false);
}

// Q5
var correctPassword = "abc123";
var password = prompt("Enter password");
if (password === "" || password === null) {
  console.log("Please enter your password");
}
else if (password === correctPassword) {
  console.log("Correct! The password you entered matches the original password");
}
else {
  console.log("Incorrect password");
}

// Q6 (fixed: added the missing } )
var greeting;
var hour = 13;
if (hour < 18) {
  greeting = "Good day";
}
else {
  greeting = "Good evening";
}
console.log(greeting);

// Q7
var time = prompt("Time like 1900") * 1;
if (time >= 0 && time < 1200) {
  console.log("Good morning!");
}
else if (time >= 1200 && time < 1700) {
  console.log("Good afternoon!");
}
else if (time >= 1700 && time < 2100) {
  console.log("Good evening!");
}
else if (time >= 2100 && time <= 2359) {
  console.log("Good night!");
}

// ========== PART 3: ARRAYS ==========

// Q1 and Q2: empty arrays
var studentNames = [];
var studentList = [];

// Q3 to Q6
var names = ["Ali", "Sara"];
var numbers = [1, 2, 3];
var booleans = [true, false];
var mixed = ["Ali", 20, true];

// Q7
var q = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];
console.log("Qualifications:");
console.log("1) " + q[0]);
console.log("2) " + q[1]);
console.log("3) " + q[2]);
console.log("4) " + q[3]);
console.log("5) " + q[4]);
console.log("6) " + q[5]);
console.log("7) " + q[6]);
console.log("8) " + q[7]);

// Q8
var students = ["Michael", "John", "Tony"];
var scores = [320, 230, 480];
console.log("Score of " + students[0] + " is " + scores[0] + ". Percentage: " + scores[0] / 500 * 100 + "%");
console.log("Score of " + students[1] + " is " + scores[1] + ". Percentage: " + scores[1] / 500 * 100 + "%");
console.log("Score of " + students[2] + " is " + scores[2] + ". Percentage: " + scores[2] / 500 * 100 + "%");

// Q9
var colors = ["Red", "Green", "Blue"];
console.log("Colors: " + colors);
colors.unshift(prompt("Color for the beginning"));   // a
console.log("a) " + colors);
colors.push(prompt("Color for the end"));            // b
console.log("b) " + colors);
colors.unshift("Pink", "Purple");                    // c
console.log("c) " + colors);
colors.shift();                                      // d
console.log("d) " + colors);
colors.pop();                                        // e
console.log("e) " + colors);
var place = prompt("Index to add a color") * 1;      // f
var newColor = prompt("Color name");
colors.splice(place, 0, newColor);
console.log("f) " + colors);
var start = prompt("Index to delete from") * 1;      // g
var count = prompt("How many to delete") * 1;
colors.splice(start, count);
console.log("g) " + colors);

// Q10: compare two scores, swap if the first is bigger
var m = [320, 230, 480, 120];
var temp;
console.log("Scores of Students : " + m);
if (m[0] > m[1]) { temp = m[0]; m[0] = m[1]; m[1] = temp; }
if (m[2] > m[3]) { temp = m[2]; m[2] = m[3]; m[3] = temp; }
if (m[0] > m[2]) { temp = m[0]; m[0] = m[2]; m[2] = temp; }
if (m[1] > m[3]) { temp = m[1]; m[1] = m[3]; m[3] = temp; }
if (m[1] > m[2]) { temp = m[1]; m[1] = m[2]; m[2] = temp; }
console.log("Ordered Scores of Students : " + m);

// Q11
var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
var selectedCities = cities.slice(2, 5);
console.log("Cities list: " + cities);
console.log("Selected cities list: " + selectedCities);

// Q12
var arr = ["This", "is", "my", "cat"];
console.log("Array: " + arr);
console.log("String: " + arr[0] + " " + arr[1] + " " + arr[2] + " " + arr[3]);

// Q13: First In First Out
var queue = [];
queue.push("keyboard", "mouse", "printer", "monitor");
console.log("Devices: " + queue);
console.log("Out: " + queue[0]);
queue.shift();
console.log("Out: " + queue[0]);
queue.shift();
console.log("Out: " + queue[0]);
queue.shift();
console.log("Out: " + queue[0]);
queue.shift();

// Q14: Last In First Out
var stack = [];
stack.push("keyboard", "mouse", "printer", "monitor");
console.log("Devices: " + stack);
console.log("Out: " + stack[3]);
stack.pop();
console.log("Out: " + stack[2]);
stack.pop();
console.log("Out: " + stack[1]);
stack.pop();
console.log("Out: " + stack[0]);
stack.pop();

// Q15: the dropdown menu is in index.html