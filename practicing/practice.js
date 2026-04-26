/* let str1 = 'Bisrat';
console.log(str1, typeof str1);

let str2 = "Asres";
console.log(str2,typeof str2);

let val1  = undefined;
console.log(val1, typeof val1);

let val2 = null;
console.log(val2, typeof val2);

let myNum = 1000;
console.log(myNum, typeof myNum);

let myName = 'Bisrat';
let myAge = 16;
let canWriteJs = true;

console.log(`Hello, my name is ${myName}, I am ${myAge} years old and I can code Javascript : ${canWriteJs}`) */

/* Calculating pythagores theorm */

// const sideA = parseInt(prompt('Writ the base of the triangle in number:'));
// const sideB = parseInt(prompt('Write the height of the triangle in number:'))

/* const sideA = 3;
const sideB = 4;

let sideC;

sideC =Math.sqrt( sideA** 2 + sideB**2);    
console.log(`The hypotenuse is `,sideC);
 */

/* let a = 4
let b = 5
let c = 6;

console.log(a + b);
console.log(Number((a / c).toFixed(2)));

c = c % b;
console.log(c);
 */

/* let a = 5;
let b = '5';
console.log(a == b)
console.log(a === b);


console.log( a != b)
console.log( a !== b);

let x  = false;
console.log(!x); */

/* MILE TO KILOMETER */
/* 
let button1 = document.querySelector(".btn");
let button2 = document.querySelector(".btn2");

let mile = 1.60934;
let kiloMeter = 0.6214
button1.addEventListener("click", function () {
    let number = prompt('Write number in km to change to mile');

    

    result = number * kiloMeter;
    console.log(result,'Miles');
});

button2.addEventListener('click', function(){
    let number = prompt('Enter number in miles to change to km');

    result = number * mile;
    console.log(result, 'kilometers ');
    
}) 
*/


/* BODY MASS INDEX */
let height =  (parseFloat(prompt('Enter your height in cm'))) / 100 ;
let weight = parseFloat(prompt('Enter your weight in kg'));

let bmi = Number((weight / height**2).toFixed(2));
console.log(bmi);