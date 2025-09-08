//Question no:1
var char = prompt("Enter a character (number or string):");

var code = char.charCodeAt(0);

if (code >= 48 && code <= 57) {
   document.write("It is a Number ");
} 
else if (code >= 65 && code <= 90) {
    document.write("It is an upper case letter." + "<br><br>");
} 
else if (code >= 97 && code <= 122) {
    document.write("It is a lowercase Letter" + "<br><br>");
}
else {
    document.write("It is not a alphabet or number" + "<br><br>");
}
//Question no:2
var num1 = +prompt("Enter the first integer");
var num2 = +prompt("Enter the second integer");

if (num1 > num2) {
    document.write(num1 + " is greater than " + num2 + "<br><br>");
}
else if (num2 > num1) {
    document.write(num2 + " is greater than " + num1 + "<br><br>");
}
else if(num1 == num2){
    document.write("Both number are equal" + "<br><br>");
}
else{
    document.write("Enter a valid number"  + "<br><br>");
}
//Question no:3
var num = +prompt("Enter your number");

if (num > 0) {
    document.write(num + " is positive" + "<br><br>");
}
else if (num < 0) {
    document.write(num + " is negative" + "<br><br>");
}
else {
    document.write(num + " is zero" + "<br><br>");
}

//Question no:4
var char = prompt("Enter a single character:");

char = char.toLowerCase();

if (char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
    document.write("true" + "<br><br>");
}
else {
    document.write("false" + "<br><br>");
}

//Question no:5
var password = +prompt("Enter your password");

if (password === "") {
    document.write("Please enter your password" + "<br><br>");
}
else if (password === 1234) {
    document.write("Correct! The password you entered matches the original password" + "<br><br>");
}
else {
    document.write("Incorrect password" + "<br><br>");
}

//Question no:6
var hour = +prompt("Enter hour for greeting");

if (hour < 18) {
    greeting = "Good day";
    document.write(greeting + "<br><br>");
}
else {
    greeting = "Good evening";
    document.write(greeting + "<br><br>");
}

var time = +prompt("Enter your time in 24 hours clock");

if(time >= 0 && time < 1200){
    document.write("Good morning");
}
else if(time >= 1200 && time < 1700){
    document.write("Good afternoon");
}
else if(time >= 1700 && time < 2100){
    document.write("Good eveninig");
}
else if(time >= 2100 && time < 2359){
    document.write("Good night");
}
else{
    document.write("Invalid time entered!");
}
