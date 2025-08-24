// # problem - 01
var area = 800;
var vagavagi = area / 2;
console.log(vagavagi);


// # problem - 02
var money = 10000;

if(money >= 25000){
    console.log("Laptop");
}
else if (money >= 10000){
    console.log("cycle");
}
else {
    console.log("chocolate");
}

// # problem - 03
var lastDay = 11 ;

for (var i = 1; i <= lastDay; i++) {
  if (i % 3 === 0) {
    console.log(i + " : medicine");
  } else {
    console.log(i + " : rest");
  }
}


// # problem - 04
var fileName= "pdfData.jpg";

if (fileName[0] === '#') {
  console.log("Store");
} else if (fileName.endsWith(".pdf")) {
  console.log("Store");
} else if (fileName.endsWith(".docx")) {
  console.log("Store");
} else {
  console.log("Delete");
}


// # problem - 05
var student = { 
    name: "jhankar", 
    roll: 1014, 
    department: "cse" 
};

var emailAddress = '@ph.ac.bd';

var studentEmail = student.name + student.roll + '.' + student.department + emailAddress;

console.log(studentEmail);

// # problem - 06

var experience = 30;
var startingSalary = 45000;

var currentSalary = startingSalary;

for (var i = 1; i <= 30; i++) {
  currentSalary = currentSalary + currentSalary * 0.05;
}
currentSalary = currentSalary.toFixed(2);

console.log(currentSalary);