// Question 1: Control Flow & Conditional Logic (15 Marks)
// Write a JavaScript program that takes a variable score and uses a switch statement to print a grade:
// A: 90–100
// B: 80–89
// C: 70–79
// D: 60–69
// F: below 60
// Then, use a ternary operator to check if the student has passed (60 or above) or failed, and print the result.
let score = 92;
let grade;

switch (true) {
  case score >= 90 && score <= 100:
    grade = "A";
    break;

  case score >= 80 && score <= 89:
    grade = "B";
    break;

  case score >= 70 && score <= 79:
    grade = "C";
    break;

  case score >= 60 && score <= 69:
    grade = "D";
    break;

  case score > 60:
    grade = "F";
    break;

}


console.log("Grade", grade);


// Question 2: Type Conversion, Truthy & Falsy Values (15 Marks)

// Create a program that:Takes a string input like "25" and converts it into a number.
// Tests whether different values (0, "", "hello", null, undefined, NaN) are truthy or falsy using if statements.
// Print out which values are truthy and which are falsy.

let input = "25";
let convertedNumber = Number(input);

console.log("Converted Number:", convertedNumber);
console.log("Type:", typeof convertedNumber);

let values = [0, "", "hello", null, undefined, NaN];

for (let i = 0; i < values.length; i++) {
    if (values[i]) {
        console.log(values[i], "is Truthy");
    } else {
        console.log(values[i], "is Falsy");
    }
}

// Question 3: Functions & Logical Operators (20 Marks)

// Write a function named greetingBot that:
// Takes a user’s name and a boolean value isMorning.
// If
// isMorning is true, return "Good morning, [name]!"; otherwise, return
// "Hello, [name]!". Use logical operators and template literals to build
// your output.
// Then test your function with different inputs.


function greetingBot(name, isMorning) {
    if (isMorning) {
        return `Good morning, ${name}!`;
    } else {
        return `Hello, ${name}!`;
    }
}

// Testing 
console.log(greetingBot("James", true));
console.log(greetingBot("James", false));
console.log(greetingBot("Litha", true));


// Question 4: Objects & Methods (30 Marks)

// Create
// a JavaScript object named post representing a social media post with
// these properties: username, caption, likes, comments (array data type).

// Add a method inside the object named addLike() that increases the like count by 1.
// Then, use object destructuring to extract and print the username and caption.

let post = {
  username: "litha",
  caption: "",
  likes: 0,
  comments: [],

  addLike: function () {
    this.likes += 1;
  }
};

post.addLike();
post.addLike();

console.log("likes:", post.likes);

let { username, caption } = post;

console.log("Username:", username);
console.log("Caption:", caption);




// Question 5: Loops, Spread Operator & Pattern Printing (50 Marks)
// Create two arrays of numbers, merge them using the spread operator, and print the combined array.

let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let combined = [...arr1, ...arr2];

console.log("Merged Array:", combined);


// Use a for loop to print the following pattern:

//             *
//          *    *
//       *    *    *
//    *     *    *    *
// *     *    *    *    *

let rows = 5;
let pyramid = "";

for (let i = 1; i <= rows; i++) {
  
  // Left padding (to center it)
  pyramid += " ".repeat((rows - i) * 3);

  // Stars with spaces between them
  for (let j = 1; j <= i; j++) {
    pyramid += "*";
    
    if (j < i) {
      pyramid += "     "; 
    }
  }

  pyramid += "\n";
}

console.log(pyramid);



