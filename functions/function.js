// /* Function declaration */
// function sayHi(){
//     let you = prompt('What\'s your name? ');
//     console.log('Hello ', you + '!');

// }
// sayHi();

/* let varContainingFunction = function(){
    let varInFunction = 'I am in a function';
    console.log('hi there!', varInFunction);
};
varContainingFunction();

function addNumbers(a,b){
    let result = a + b;
    return result;
}
console.log(addNumbers(3,4));

let num1 = 7;
let num2 = 8;

console.log(addNumbers(num1,num2))
console.log(addNumbers(9,8)); */

/* let descriptiveWords = ['white','tall','short','wide', 'red', 'hi','you\'re'];

function enterName(){
    let ask = prompt('what is your name? ');
    let randomNum = Math.floor(Math.random() * descriptiveWords.length );
    console.log(ask, descriptiveWords[randomNum]);
}
enterName(); */

// function tester(para1 , para2){
//     return para1 + ' ' + para2;
// }

// const arg1 = 'argument 1';
// const arg2 = 'argument 2';

// console.log(tester(arg1, arg2));

// /* function myFunc(param1, param2){
//     // code here
// } */

// function addTwoNumbers(a, b){
//     console.log(a + b);
// }

// addTwoNumbers('arg 1', 'arg 2');

// function calculator (x, y,operator){
//     if(operator === "+"){
//         console.log(x + y );
//     } else if(operator === "-"){
//         console.log(x - y);
//     } else if(operator === "*"){
//         console.log(x * y);
//     } else if (operator === "/"){
//         console.log(x / y);
//     } else{
//         console.log(x + y)
//     }

// }

// calculator(5,6);
// calculator(5,6,'+');
// calculator(5,6,'-');
// calculator(5,6,'*');
// calculator(5,6,'/');

// function calculation(x ,y){
//     console.log( x + y);
// }

// calculation(); // NaN
// calculation(3,4); // 7
// calculation(4); // NaN
// calculation(2,3,4,5)

// function calculation2(x = 4, y = 7){
//     console.log(x + y);
// }

// calculation2(); // 11 use default value
// calculation2(30,40); // 70 overide the default value
// calculation2(4); // user for x 4 and for y use default which is 7 so 11
// // calculation2(3,4,5,6);

// let fun = (x,y) => console.log(x + y);
// fun(3,4);

// let fun2 = x => console.log(x);
// fun2('Bisrat');

// let fun3 = () => console.log('Hi Bisrat');
// fun3();

// let fun4 = () => {
//     console.log('hi there');
//     console.log('How are you!');
// };
// fun4();

// function doingStuff(x){
//         console.log(x);
// }
// doingStuff('Bisrat Shimelis');

// let doingStuff2 = x => console.log(x);
// doingStuff2('Bisrat grade 10');

// let addTwoNumbers = (x, y ) => console.log( x + y);
// addTwoNumbers(3,4);

// let sayHi = () => console.log('Hi');
// sayHi();

// const arr = ['squirrel', 'alpaca','buddy'];
// arr.forEach(e => console.log(e));

// function add(a = 2, b = 3){
//     return a + b;
// }

// console.log(add()); // 5
// console.log(add(10)); // 13
// console.log(add(12,13)); // 25
// console.log(add(0 , 13)); // 13

// function greet(name){
//      return 'Hello' + name;
// }

// console.log(greet("Bisrat"));
// console.log(greet());

// let greet2 = name  => console.log("Hello", name);

// greet2('Bisrat');

// function createGreeting(name){
//     return "Welcome back " + name + "!";
// }

// let bisratName = createGreeting('Bisrat');
// console.log(bisratName);

// function calculate(num1 = 1, num2 = 2, operator){
//     if(operator === '+'){
//         return num1 + num2;
//     } else if(operator === '-'){
//         return num1 - num2;
//     } else if (operator === "*"){
//         return num1 * num2;
//     } else if(operator === '/'){
//         return num1 / num2;
//     } else{
//         console.log('You don\'t add an operator ')
//         return num1 + num2;
//     }

// }
// console.log(calculate());
// console.log(calculate(3,4));
// console.log(calculate(3,4,"*"));
// console.log(calculate(4,5,"/"));
// console.log(calculate(5,6,'-'));
// console.log(calculate(2,3,'_'));

// let adjectives = ['Happy', "Tall","Blue",'Quiet',"Fast", "Expensive"];

// function describeUser(name){
//     let randomNumber = Math.floor(Math.random() * adjectives.length);
//     return name + " " + adjectives[randomNumber];
// }

// console.log(describeUser('Bisrat'));

// // Debug
// function add2(a,b){
//     return a + b;
// }
// console.log(add2(3,4));

// let names = ['so','much','fun'];
// let messages = ['Javascript', 'is',...names, 'and', 'very','powerful'];
// console.log(names);
// console.log(messages);

// function addTwoNumbers(x, y){
//     console.log(x + y);
// }

// let arr = [5,6];
// addTwoNumbers(...arr);

// let numbers = [3,4];
// addTwoNumbers(...numbers);

// function  addFourNumbers(a,b,c,d){
//     return a + b + c + d;
// }
// let arr2 = [3,4];
// let arr3 = [7,8];
// console.log(addFourNumbers(...arr2,...arr3));
// // console.log(addFourNumbers(...arr2))// NaN

// function hi(param1,param2,...param3){
//     console.log(param1, param2, param3);
// }

// hi('Hi', 'there', 'how are you?', 'I am fine', 'what about you');

// let arr = [1,2,3];

// let newArray = [0,...arr,4];
// console.log(newArray);

// function test(a,b){
//     return a + b;
// }

// let numbers = [1,2,3,4];
// console.log(test(...numbers));

// function test(a,b,c){
//     console.log(a,b,c);
// };
// let numbers2 = [10,20];
// test(...numbers2);

// let arr = [1,2,3];
// let copy = arr;
// copy.push(4);
// console.log(arr);

// let arr = [1, 2, 3];
// let copy = [...arr];
// copy.push(4);
// console.log(arr);

// let admins = ["Alice", "John"];
// let users = ["bisrat", "asres"];

// merge = [...admins, ...users];
// console.log(merge);

// function test(...args) {
//   console.log(args);
// }

// // test(...[1, 2, 3]);

// let arr = [1,2,3];
// console.log(...arr);

// function test(a,b){
//     return a + b;
// }
// let nums = [5,10];
// console.log(test(...nums));

// let numbers = [10,20,30];
// let copy = [...numbers];
// //console.log(copy);
// copy.push(40);
// console.log(copy);
// console.log(numbers);

// function showItems(...items){
//     console.log(items);
// };

// showItems('hi','there','how are you?');

// function getRandomDamage() {
//   return Math.floor(Math.random() * 20) + 1;
// }

// function playerAttack(enemyHealth) {
//   let damage = getRandomDamage();
//   console.log("You hit the enemy for ", damage);
//   return enemyHealth - damage;
// }

// function enemyAttack(playerHealth) {
//   let damage = getRandomDamage();
//   console.log("Enemy hits you for ", damage);
//   return playerHealth - damage;
// }

// function startGame() {
//   let playerHealth = 100;
//   let enemyHealth = 100;

//   while (playerHealth > 0 && enemyHealth > 0) {
//     enemyHealth = playerAttack(enemyHealth);

//     if (enemyHealth <= 0) {
//       console.log("You win!");
//       break;
//     }

//     playerHealth = enemyAttack(playerHealth);

//     if (playerHealth <= 0) {
//       console.log("You lost!");
//       break;
//     }

//     console.log("Player Health: ", playerHealth);
//     console.log("Enemy Health: ", enemyHealth);
//     console.log("----------------------");
//   }
// }
// startGame();

// let favoriteSubject = prompt('What is your favorite subject? ');
// console.log(favoriteSubject);

// function addTwoNumbers(a,b){
//  return a + b;
// }

// let result = addTwoNumbers(4,5);
// console.log(result);

// function addNums(a,b){
//   return a + b;
// }

// let resultsArr = [];

// for(let i = 0; i < 10; i++){
//   let result = addNums(i, 2*i);
//   resultsArr.push(result);
// }

// console.log(resultsArr);
/* let adjectives = ['fast','slow','high','tall','short','beautiful'];

function userInput(){
  let askName = prompt('What is your name?');
  let randomNumber = Math.floor(Math.random() * adjectives.length);
  return askName + " " + adjectives[randomNumber];
} */

// function calculator (x, y,operator){
//     if(operator === "+"){
//         return x + y
//     } else if(operator === "-"){
//         return x - y
//     } else if(operator === "*"){
//         return x * y
//     } else if (operator === "/"){
//         return x / y
//     } else{
//         return x + y
//     }

// }

// let array = [];

// for(let i = 0; i < 10; i++){
//   let value = i * 5;
//   let result2 = i * i;
//   let response = calculator(value, result2);;
//   array.push(response);
// }

// function returnValue(a,b){
//   return a + b; // change + > ,
// }

// console.log(array);

// let addTwoNumbers = (a,b) => a + b;

// let result = addTwoNumbers(3,4);
// console.log(result);

// let minusTwoNumbers = (a,b) => {
//   console.log('Substracting...');
//   return a + b;

// }

// const greet = name => 'Hello ' + name;
// console.log(greet('bisrat'));

// let makeSandwich = (bread,cheese) => bread + ' with ' + cheese;
// let result = makeSandwich('Bread' , 'Cheese');
// console.log(result);

// let makeSandwich2 = (bread, cheese) => {
//   console.log('Washing hands..');
//   console.log('Adding the ingridients');
//   return bread + ' with ' + cheese;
// };

// let result2 = makeSandwich2('bread', 'cheese');
// console.log(result2);

// let mystery = (a,b) => {
//   return a * b;
// }
// console.log(mystery(2,3))

// LOCAL VARIABLE IN FUNCTIONS
/* function testAvailability(x){
  console.log('Available here: ', x);
}

testAvailability('Hi');
console.log('Not availability here', x); */

// function testAvailability(){
//   let y = 'Local Variable';
//   console.log('Available here ', y);
// }

// testAvailability();
// console.log('is not available here', y);

// function testAvailability(){
//   let y = 'I will be returned';
//   console.log("Available here", y);
//   return y;
// };

// let z = testAvailability();
// console.log(z);
// // console.log('Not available here', y);

// function myName(){
//   var num = 10;
//   if(num > 0){
//     let y = 10;
//      console.log(num);
//   }
//  console.log(y);
// }

// myName();

// function doingStuff]

// function doingStuff(){
//   if(true){
//     var x = 'local';

//   }

//   console.log(x);
// }

// doingStuff();

// function doingStuff(){
//   if(true){
//     console.log(x);
//     var x = 'Local';
//   }
// }
// doingStuff();

// function greet(name){
//   let message = "Hello, " + name + "!";
//   console.log('Inside function ', message);
// }
// greet('Bisrat');

// // console.log('Outside function ', message); error because message not get.

// function favoriteColor(color){
//   let value = color;
//   console.log(value);
// }
// let outsideResult = favoriteColor('green');
// console.log(outsideResult);
// // console.log(value); reference error outside variable access

// function calculateSquare(number){
//   let result = number * number;
//   return result;
// }

// let outsideValue = calculateSquare(4);
// console.log(outsideValue);

// function varTest(){
//   console.log(x)
//   if(true){
//     var x = 'I am a var';
//   }
//   console.log("Inside function ", x);
// }

// varTest();

// function letTest(){
//   if(true){
//     let y = ' I am a let';
//   }
//   console.log('Inside function ', y);
// }

// // letTest(); it through an error cuz let is block scoped means it repects the curly braces.

// function scopeCheck(){
//   if(true){
//     var varVar  = 'var variable'
//     let letVar = 'let variable';
//   }
//   console.log(varVar);
//   // console.log(letVar); it is error because  fo block scoped
// }

// scopeCheck();

// function hoistVar(){
//   console.log(a);
//   var a = 10;
// }

// hoistVar();

// function hoistLet(){
//   // console.log(b); error cuz hoisting is not allowed in let
//   let b = 'bisrat';
// }
// hoistLet();

// function hoistTest(){
//   console.log(x);
//   // console.log(z); error cuz let
//   let z = 'file';
//   var x = 'var '
// }

// hoistTest();

// function gameScore(score){
//   let bonus = score + 10;
//   return bonus;

// }

// // console.log(bonus); error because let is block scoped
// let bonusValue = gameScore(10);
// console.log(bonusValue);

// function doingStuff(){
//   if(true){
//     // console.log(x); error
//     const x = 'Name';
//     console.log(x); // correct
//   }
//   // console.log(x); error
// }

// doingStuff();

// let globalVar = "Accessible Everywhere!";
// console.log('Outside function >>>>>>>', globalVar);

// function creatingNewScope(x){
//   console.log('Accessible also here >>>>>>>>>>', globalVar);
// }
// creatingNewScope('some parameter');

// console.log('Also available ');

// let x  = 10;

// function test(){
//   let x = 5;
//   console.log(x);
// };

// test();
// console.log(x);

// let message = "Hello";

// function showMessage(){
//   console.log(message);
// }
// showMessage();

// function myFunction(){
//   let a = 20;
// }
// // console.log(a); error because a is local

// // modifying global variable;

// let count = 0;

// function increment(){
//   count++;
// };

// increment();
// console.log(count);
// increment();
// console.log(count);

// let number = 50;

// function printNumber(){
//   let number = 100;
//   console.log(number);
// };
// printNumber();
// console.log(number);

// if(true){
//   var a = 'var a';
//   let b = 'let b';
// }

// console.log(a);
// // console.log(b); error

// function test(){
//   x = 10;
// };
// test();
// console.log(x);

// let z = 1;

// function outer(){
//   let z = 2;

//   function inner(){
//     console.log(z);
//   }

//   inner();

// }

// outer();

// var x = 5;

// function test(){
//   console.log(x);
//   var x = 10;
// }

// test();

// var x = 10;

// function test(){
//   console.log(x);
//   let x = 20;
// }
// test();

// let x = 'global';

// function doingStuff(x){
//   console.log(x);
// };
// doingStuff('Hi there!');

// function confuseReader(){
//   x = 'Hi there how are you?';
//   console.log('Inside function ', x);
// };

// confuseReader();
// console.log('Outside the function ', x);

// let score = 10;

// function updateScore(){
//   score = 20;
// };

// function resetScore(){
//   let score = 0;
// }

// updateScore();
// resetScore();

// console.log(score);

// let immediateInvokedFunction = (function(){return 'Hi there!'})();
// console.log(immediateInvokedFunction);

// (function(){
//   let message = 'Hello';
//   console.log(message);
// })();

// console.log(message); error access that doesnt exist

// let value = 1000;
// (function(){
//   value = 10000;
//   console.log(value);
// })();

// let newResult = (function(){
//   value = 10000000;
//   return value
// }());
// console.log(newResult);

// (function(x){
//   value = x;
//   console.log(value)
// })('Bisrat');

// function getRecursive(nr) {
//   console.log(nr);
//   if (nr > 0) {
//     getRecursive(--nr);
//   }
// }
// getRecursive(3);

// function recursion(n){
//   console.log(n);
//   if(n <= 0){
//     console.log('done');
//     return;
//   };

//   recursion(n - 1)
// }

// // recursion(4);
// function getRecursive(nr) {
//   console.log(nr);
//   if (nr > 0) {
//     getRecursive(--nr);
//   }
//   console.log('hi there ', nr);
// }
// getRecursive(1);

// function getRecursive(nr) {
//   console.log("Start:", nr);

//   if (nr > 0) {
//     console.log("Calling with:", nr - 1);
//     getRecursive(nr - 1);
//     console.log("Returned to:", nr);
//   }

//   console.log("End:", nr);
// }

// getRecursive(1);

// function factorial(nr){
//   if(nr === 0){
//     return 1;
//   }

//   return nr * factorial(--nr);
// }
// console.log(factorial(20));

// function doOuterFunctionStuff(nr) {
//  console.log("Outer function");
//  doInnerFunctionStuff(nr);
//  function doInnerFunctionStuff(x) {
//  console.log(x + 7);
//  console.log("I can access outer variables:", nr);
//  }
// }
// doOuterFunctionStuff(2);

// function display(nr){
//   console.log(nr);
//   if(nr > 1){
//     display(--nr);
//   };
// };
// display(5);
// console.log("Done");

// function sum(nr){
//   if(nr === 1){
//     nr + sum(nr - 1);
//   };
// };
// console.log(sum(4));

// function doOuterFunctionStuff(nr){
//   console.log('Outer function');

//   doInnerFunctionStuff(nr);

//   function doInnerFunctionStuff(x){
//     console.log(x + 7);
//     console.log('I can access outer variable: ', nr);
//   }
// };

// doOuterFunctionStuff(2);

// function outer(nr){
//   function inner(){
//     let x = 10;
//     console.log(x);
//   }

//   inner();

//   // console.log(x) error it through an error
// }
// outer(11);

// function doOuterFunctionStuff(nr){
//   doInnerFunctionStuff(nr);

//   function doInnerFunctionStuff(x){
//     let z = 'hello';
//     console.log(z);
//   }

//   console.log('Not accessible ', z)
// }
// doOuterFunctionStuff();

// function doOuterFunctionStuff(nr){
//   doInnerFunctionStuff(nr);

//   function doInnerFunctionStuff(x){
//     let z = 10;
//   }
// }

// doInnerFunctionStuff(3);

// let start = 0;

// function countDown(value){
//    console.log(value);

//    if(value < 1){
//     return;
//    }

//    if(!(value < 1)){
//     return countDown(value - 1);

//    }
// };

// countDown(start);

// let start = 10;

// function countDown(value){
//   console.log(value);

//   if(value < 1){
//     return;
//   }

//   return countDown(value - 1);
// }
// countDown(start);

// let start = 10;

// function countDown(value){
//   console.log(value);

//   if(value < 1){
//     return;
//   };

//   return countDown(--value);
// };

// console.log(countDown(start));

// let startValue = 7;

// function countDownMessage(value){
//   console.log(value);

//   if(value === 0){
//     console.log('Count down finished!');
//     return;
//   }

//   if(value > 0){
//     return countDownMessage(--value);
//   }
// };

// countDownMessage(startValue);

// let point = 1;

// function countUp(value){
//   console.log(value);

//   if(value === 8){
//     console.log('Finished counting!');
//     return;
//   }
//   if(value < 8){
//     return countUp(++value);
//   }
// };
// countUp(point);

// let target = 5;

// function countUp2(value){
//   console.log(value);

//   if(value === target){
//     return;
//   } else{

//   return countUp2(++value);
//   }

// };
// countUp2(0);

// function greet(name) {
//   console.log("Hello " + name);
// }

// function processUserInput(callback) {
//   let name = "Bisrat";
//   callback(name);
// }

// processUserInput(greet);


/* 
#########################################
  FUNCTION CALL BACKS
#########################################

*/



// function hello(callback){
//   console.log('Hello!')
//   callback();
// };

// function goodBye(){
//   console.log('goodbye!');
// };

// function leave(){
//   console.log('Leave');
// }

// sum(displayConsole, 2,4);
// sum(displayPage, 4,5);

// function sum(callback, x,y){
//   let result = x + y;
//   callback(result);
// };

// function displayConsole(result){
//   console.log(result);
// }

// function displayPage(result){
//   document.querySelector('#myH1').textContent = result;
// }

// function greet(name){
//   console.log('Hello ' + name);
// };

// function processUser(callback){
//   let userName = 'Bisrat';
//   callback(userName);
// };

// processUser(greet);

// console.log('Start');

// setTimeout(function(){
//   console.log('Finished after 2 seconds');
// },2000);

// console.log('End');



// function test(callback){
//   callback(5);
// };

// test(function(x){
//   console.log(x * x);
// })


// function multiply(x){
//   console.log(x * x);
// }

// function calculate(a,b,callback){
//   callback(a,b);
// }

// function add(a,b){
//   console.log('Addition');
//   console.log(a + b);
// };

// function subtract(a,b){
//   console.log('Subtraction');
//   console.log(a - b);
// };

// function multiply(a,b){
//   console.log('Multiplication')
//   console.log(a * b);
// };

// function divide(a,b){
//   console.log('Division')
//   console.log(a / b);
// };

// calculate(5,3,add);
// calculate(5,3,subtract);
// calculate(5,3,multiply);
// calculate(5,3,divide);


// function repeat(times, callback){
//   for(let i = 0 ;  i < times; i++){
//     callback();
//   }
// };

// repeat(3,function(){
//   console.log('Hello');
// });


// function myForEach(array, callback){
//   let arrayList = [1, 2, 3, 4, 5, 5];
//   for(let i = 0; i < arrayList.length; i ++){
//     callback(array);
//   }
// };

// function console(value){
//   console.log(value);
// };


// myForEach([2,3,4],console([2,3,4]));

// function doFlexibleStuff(executeStuff){
//   executeStuff();
//   console.log('Inside the function');
// }

// let functionVariable = function(){
//   console.log('Not so secret though.');
// };

// doFlexibleStuff(functionVariable);

// let anotherVariable = function (){
//   console.log('Another anonymous function implementation');
// };

// doFlexibleStuff(anotherVariable);


// let youGotThis = function(){
//   console.log('You are doing really well!, keep coding!');
// };

// setTimeout(youGotThis, 2000);

// let userName = prompt("What is your name");
// setTimeout(() => {
//   console.log('Hello ' + userName );
// },3000);

// function recursive(num){
//   console.log(num);
//   if (num > 0){
//     recursive(--num);
//   }else{
//     return;
//   }
// };

// recursive(10);

// function showOne(){
//   console.log('One');
// };

// function showTwo(){
//   console.log('Two');
// };

// function showThree(){
//   console.log('Three');
// }

// function showFour(){
//   console.log('Four');
// };

// showFour();

// setTimeout(() => {
//   showOne();
// },1000);

// showThree();
// showOne();
// showTwo();


// let val = 10;

// function tester(val){
//   console.log(val);
//   val += 10;

//   if(val < 100){
//     return tester(val);
//   }
//   return val;
// };
// tester(val);
// console.log(val);


// let testFunction = function(){
//   console.log('Hello');
// }();


(function(){
  console.log('Welcome!');
})();

(function (){
  let firstName = "Bisrat";
})();

let result = (function(){
  let firstName = 'Bisrat';
  return firstName;
})();

console.log(result);

(function(firstName){
  console.log('My name is ' + firstName );
})('Bisrat');


let test2 = (num) => num + 5;
console.log(test2(24));

var addFive1 = function addFive1(num){
  return num + 2; 
};

let addFive2 = (num) => num + 2;
console.log(addFive1(14));