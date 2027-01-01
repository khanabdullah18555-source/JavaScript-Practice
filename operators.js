// JavaScript Operators 
// Arithmetic operator
let n1 =10;
let n2 =5;
console.log("Addition : ",n1 + n2 );
console.log("Subtraction : ",n1 - n2);
console.log("Multiplication : ",n1 * n2 );
console.log("Division :",n1 / n2 );
console.log("Modulus : ",n1 % n2);
console.log("Exponent :",n1 ** n2);
console.log("Increment :",++n1);
console.log("Decrement :", --n2);

// Logical operators
let x =true;
let y =false;
console.log("Logical AND :", x && y);
console.log("Logical OR :", x || y);
console.log("Logical NOT :", !x);

// Comparison operators
let a =10;
let b ="10";
console.log(a == b);
console.log(a === b);
console.log(a != b);
console.log(a !== b);
console.log(a > b);
console.log(a < b);
console.log(a >= b);
console.log(a <= b);

// Assignment operators
let num =10;
console.log(num);
console.log(num += 5);
console.log(num -= 5);
console.log(num *= 5);
console.log(num /= 5);
console.log(num %= 5);
console.log(num **= 5);

// Conditionals (if-else, switch)
// if-else statement 
let age =12;
if(age >= 18){
    console.log("Your an adult");
} else {
     console.log("Your a minor");
}

// Switch case statement
let day=8;
switch(day){
    case 1 :
    console.log("Monday");
    break;
    case 2 :
    console.log("Tuesday");
    break;
    case 3 :
    console.log("Wednesday");
    break;
    case 4 :
    console.log("Thursday");
    break;
    case 5 :
    console.log("Friday");
    break;
    case 6 :
    console.log("Saturday");
    break;
    case 7 :
    console.log("Sunday");
    break;
    default:
    console.log("Invalid day");
}
