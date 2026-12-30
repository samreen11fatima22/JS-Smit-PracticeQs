// pdf 3
// Age in Alert Box
let age = 21;

alert("I am " + age + " years old");

// Website Visits
let visitCount = 14;

console.log("You have visited this site " + visitCount + " times");
// Birth Year

var birthYear = 1990;

console.log("My birth year is " + birthYear);

console.log("Data type of my declared variable is " + typeof birthYear);

// Online Clothing Store
let visitorName = "John Doe";

let productName = "T-shirts";

let quantity = 5;

console.log(visitorName + " ordered " + quantity + " " + productName + "(s) on XYZ Clothing store");

// pdf 4
// VARIABLE NAMES: LEGAL & ILLEGAL
// Declare 3 variables in one statement
let name = "Sam", MyAge = 21, city = "California";
console.log("my name is : " +  name , "My age is : " + MyAge , "I am living in : " + city)


//Qs # 3 
console.log("Rules for naming JS variables");

console.log("Variable names can only contain letters, numbers, underscores and dollar signs.");

console.log("For example $my_1stVariable");

console.log("Variables must begin with a letter, underscore or dollar sign.");

console.log("For example $name, _name or name");

console.log("Variable names are case sensitive.");

console.log("Variable names should not be JS reserved keywords.");

//Declare 5 legal & 5 illegal variable names
// let userName; //camelCase
// let age;   //simple
// let my_variable; // with underscore
// let $price; //with $ sign 
// let _student; //start with underscroe


// Illegal variable names

// let 1name;  //dont starts with number
// let my-name; //hyphen dont allowed 
// let my name; // space dont allowed
// let @price; // other special characters dont allowed except $ 
// let var; // dont use JS reserved keywords

// pdf 5

//  Addition

var num1 = 3;
var num2 = 5;

var sum = num1 + num2;

console.log("Sum of " + num1 + " and " + num2 + " is " + sum);

// Subtraction, Multiplication, Division & Modulus

var num1 = 5;
var num2 = 3;

var diff = num1 - num2;
var product = num1 * num2;
var quotient = num1 / num2;
var remainder = num1 % num2;

console.log("Subtraction of " + num1 + " and " + num2 + " is " + diff);
console.log("Multiplication of " + num1 + " and " + num2 + " is " + product);
console.log("Division of " + num1 + " and " + num2 + " is " + quotient);
console.log("Modulus of " + num1 + " and " + num2 + " is " + remainder);

// JS Mathematical Expressions
var myVar;

console.log("Value after variable declaration is: " + myVar);

myVar = 5;

console.log("Initial value: " + myVar);

myVar++;

console.log("Value after increment is: " + myVar);

myVar += 7;

console.log("Value after addition is: " + myVar);

myVar--;

console.log("Value after decrement is: " + myVar);

var remainder = myVar % 3;

console.log("The remainder is: " + remainder);

// Movie Ticket Cost

var ticketPrice = 600;
var totalTickets = 5;

var totalCost = ticketPrice * totalTickets;

console.log("Total cost to buy " + totalTickets + " tickets to watcha movie is " + totalCost + " PKR");

// 
var num = 4;

console.log("4 x 1 = " + (num * 1));
console.log("4 x 2 = " + (num * 2));
console.log("4 x 3 = " + (num * 3));
console.log("4 x 4 = " + (num * 4));
console.log("4 x 5 = " + (num * 5));
console.log("4 x 6 = " + (num * 6));
console.log("4 x 7 = " + (num * 7));
console.log("4 x 8 = " + (num * 8));
console.log("4 x 9 = " + (num * 9));
console.log("4 x 10 = " + (num * 10));

// Temperature Converter

var celsius = 25;

var fahrenheitFromC = (celsius * 9 / 5) + 32;

console.log(celsius + "°C is " + fahrenheitFromC + "°F");

var fahrenheit = 70;

var celsiusFromF = (fahrenheit - 32) * 5 / 9;

console.log(fahrenheit + "°F is " + celsiusFromF + "°C");

// Shopping Cart Checkout

var priceItem1 = 650;
var priceItem2 = 100;

var qtyItem1 = 3;
var qtyItem2 = 7;

var shippingCharges = 100;

var totalCost = (priceItem1 * qtyItem1) + (priceItem2 * qtyItem2) + shippingCharges;

console.log("Shopping Cart");
console.log("Price of item 1 is " + priceItem1);
console.log("Quantity of item 1 is " + qtyItem1);
console.log("Price of item 2 is " + priceItem2);
console.log("Quantity of item 2 is " + qtyItem2);
console.log("Shipping Charges " + shippingCharges);
console.log("Total cost of your order is " + totalCost);

// Marks Percentage Sheet
var totalMarks = 980;
var marksObtained = 804;

var percentage = (marksObtained / totalMarks) * 100;

console.log("Marks Sheet");
console.log("Total marks: " + totalMarks);
console.log("Marks obtained: " + marksObtained);
console.log("Percentage: " + percentage + "%");

// Currency Conversion (PKR)

var usDollars = 10;
var saudiRiyals = 25;

var totalPkr = (usDollars * 104.80) + (saudiRiyals * 28);

console.log("Total Currency in PKR: " + totalPkr);

// Sequence Arithmetic in a Single Expression

var initialNum = 12;

var result = ((initialNum + 5) * 10) / 2;

console.log("Result of single expression arithmetic: " + result);

// Age Calculator
var currentYear = 2000;
var birthYear = 1990;

var NewAge = currentYear - birthYear;

console.log("Age Calculator");
console.log("Current Year: " + currentYear);
console.log("Birth Year: " + birthYear);
console.log("Your Age is: " + NewAge);

// The Geometrizer
var radius = 20;
var pi = 3.142;

var circumference = 2 * pi * radius;
var area = pi * (radius ** 2);

console.log("The Geometrizer");
console.log("Radius of a circle: " + radius);
console.log("The circumference is: " + circumference);
console.log("The area is: " + area);
// Lifetime Supply Calculator
var favSnack = "chocolate";
var currentAge = 15;
var maxAge = 65;
var amountPerDay = 3;

var totalNeeded = (maxAge - currentAge) * amountPerDay;

console.log("The Lifetime Supply Calculator");
console.log("Favourite Snack: " + favSnack);
console.log("Current Age: " + currentAge);
console.log("Maximum Age: " + maxAge);
console.log("Amount per day: " + amountPerDay);
console.log("You will need " + totalNeeded + " " + favSnack);