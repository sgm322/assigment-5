//Task 1
var temp = prompt("Enter Temperature in celsuis");
if (temp > 40) {
  console.log("extremly hot");
} else if (temp >= 31 && temp <= 40) {
  console.log("Hot");
} else if (temp >= 21 && temp <= 30) {
  console.log("warm");
} else if (temp >= 11 && temp <= 20) {
  console.log("cool");
} else {
  console.log("cold");
}

//Task 2
var month = parseInt(prompt("Enter Month Number(1-12)"));
switch (month) {
  case 1:
  case 3:
  case 5:
  case 7:
  case 8:
  case 10:
  case 12:
    console.log("31 days");
    break;
  case 4:
  case 6:
  case 9:
  case 11:
    console.log("30 days");
    break;
  case 2:
    console.log("28 days");
    break;
  default:
    console.log("Invaild number");
}
//Task 3
for (var i = 1; i <= 20; i++) {
  console.log(i);
}

//Task 4

var num = parseInt(prompt("Enter a starting number"));
while (num >= 1) {
  if (num % 3 === 0) {
    console.log(num);
  }
  num--;
}

//Task 5

var n;
do {
  n = parseInt(prompt("enter a number"));
} while (n <= 50);
console.log("final number:", n);

//Task 6

for (var i = 1; i <= 10; i++) {
  if (i % 2 === 0) {
    for (var j = 1; j <= i; j++) {
      console.log(j);
    }
  }
}

//Task 7
for (var i = 1; i <= 15; i++) {
  if (i % 3 === 0) {
    console.log("Fizz");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}

//Task 8
var intialScore = parseInt(prompt("Enter your intial score"));
var upadatedScore = intialScore + 20;
console.log("Initial Score:", intialScore);
console.log("Updated score:", upadatedScore);

//Task 9
var firstName = prompt("Enter Your First Name");
var orginalName = firstName;
firstName += "Syed";
console.log("Original Name:", orginalName);
console.log("Updated Name:", firstName);

//Task 10
var price = parseFloat(prompt("Enter Product Price"));
var originalPrice = price;
price *= 0.9;
console.log("Original price:", originalPrice);
console.log("Discounted Price:", price.toFixed(2));

//Task 11
var items = [];
for (var i = 0; i < 5; i++) {
  var item = prompt("Enter a Name");
  items.push(item);
}
for (var i = 0; i < items.length; i++) {
  console.log(items[i]);
}

//Task 12
var numbers = [5, 10, 15, 20, 25];
numbers[1] = 350;
numbers[3] = 102;
console.log(numbers);

//Task 13

var num = [1, 2, 3, 4, 5];
for (var i = 0; i < num.length; i++) {
  num[i] *= 2;
}
console.log(num);

//Task 14

var arr1 = [1, 2, 3];
var arr2 = [4, 5, 6];
var combined = [];
for (var i = 0; i < arr1.length; i++) {
  combined.push(arr1[i]);
}
for (var i = 0; i < arr2.length; i++) {
  combined.push(arr2[i]);
}
console.log(combined);

//Task 15
var numbers = [10, 15, 20, 25, 30];
for (var i = 0; i < numbers.length; i++) {
  if (numbers[i] % 10 === 0) {
    numbers[i] += 5;
  }
}
console.log(numbers);
