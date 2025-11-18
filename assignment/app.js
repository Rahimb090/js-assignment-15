// Q-1
var studentnames=[]

// Q-2
var studentnamesObject = new Array();
// Q-3
var array = ["apple","banana","mango"]
// Q-4
var array = ["1","2","3"]

// Q-5
var boolean = [true,false,true,false]
// Q-6
var mixed = ["apple",1,true]
// Q-7
var qualifications =["SSC","HSC","BCS","BS","BCOM","MS","M.Phil.","Phd"]
console.log(qualifications)
// Q-8
var student=["michel"]
var score=[320]
console.log("score of"+student+"is"+score+"percentage 64%")
var student2=["Jhon"]
var score2=[230]
console.log("score of"+student2+"is"+score2+"percentage 64%")
var student3=["Tony"]
var score3=[480]
console.log("score of"+student3+"is"+score3+"percentage 64%")

// Q-9
// a: Initial colors array
var colors = ["Red", "Green", "Blue"];
document.write("Initial Colors: " + colors + "<br><br>");

//  b: Add color to the beginning
var firstColor = prompt("Which color do you want to add at the beginning?");
colors.unshift(firstColor);
document.write("After adding at the beginning: " + colors + "<br><br>");

//  c: Add color to the end
var lastColor = prompt("Which color do you want to add at the end?");
colors.push(lastColor);
document.write("After adding at the end: " + colors + "<br><br>");

//  d: Add two colors to the beginning
colors.unshift("Purple");
colors.unshift("Pink");
document.write("After adding 2 more colors at beginning: " + colors + "<br><br>");

//  e: Delete the first color
colors.shift();
document.write("After deleting first color: " + colors + "<br><br>");

//  f: Delete the last color
colors.pop();
document.write("After deleting last color: " + colors + "<br><br>");

// g: Ask user to add color at any index
var indexNum = prompt("At which index do you want to add a color?");
var newColor = prompt("Enter the color name:");
colors.splice(indexNum, 0, newColor);
document.write("After adding color at index: " + colors + "<br><br>");

//  h: Ask user to delete colors
var delIndex = prompt("From which index do you want to delete?");
var delCount = prompt("How many colors do you want to delete?");
colors.splice(delIndex, delCount);
document.write("After deleting colors: " + colors + "<br><br>");

// Q-10
var scores = [320, 230, 480, 120, 180];
document.write("Scores of Students: " + scores + "<br>");
scores.sort();
document.write("Ordered Scores of Students: " + scores);

// Q-11
var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
var selectedCities = [];
selectedCities = cities.slice(1, 4);
document.write("Cities List: " + cities + "<br>");
document.write("Selected Cities List: " + selectedCities);

// Q-12
var arr = ["This ", " is ", " my ", " cat"];
var result = arr.join(''); 
console.log(result);

// Q-13
var devices = ["keyboard", "mouse", "printer", "monitor"];
while(devices.length > 0) {
console.log("Out: " + devices.shift());
}

// Q-14
var devices = [];
devices.push("keyboard");
devices.push("mouse");
devices.push("printer");
devices.push("monitor");
while(devices.length > 0) {
    console.log("Out: " + devices.pop());
}

// Q-15
var manufacturers = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];
document.write('<select>');
for(var i = 0; i < manufacturers.length; i++) {
    document.write('<option>' + manufacturers[i] + '</option>');
}
document.write('</select>');