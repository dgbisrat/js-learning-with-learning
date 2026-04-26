// // // const askUser = prompt('Hi how are you today?');

// // //console.log(Math.round(Math.random() * 100));
// // // console.log(Math.floor(4.5))/* result = 4 because it removes decimal place not round */
// // // console.log(Math.floor(4.1));/* also 4 */
// // // console.log(Math.floor(-2.1))/* result = -3 because it round for the next integer that fat from zero */
// // // console.log(Math.floor(-2.7));

// // // console.log('Hi there')
// // // console.log(Math.round(4.5))
// // // console.log(Math.round(4.1));
// // // console.log(Math.round(-2.1))
// // // console.log(Math.round(-2.7));


// // let firstName = "Bisrat";
// // console.log(firstName)
// // firstName = "asres"
// // console.log(firstName);
// // /* if the value is putted by the developer it is called 'HARD CODED' */

// // /* strings */
// // let singleString = 'Bisrat';
// // let doubleString = 'doubleString';

// // /*  */
// // let funActivity = "let's learn Javascript";

// // let language = 'Javascript';
// // let message = `Let's learn ${language}`;
// // console.log(message);

// // /* Using Escape character */

// // let str = "Hello, what's your name? Is it \"Mike\"";/* used to include double quote when the text is surrounded by double quote */
// // console.log(str)
// // let str2 = 'Hello, what\'s your name? Is it "Mike"'; /* used to add single quote in the single quote string */
// // console.log(str2);

// // let str3 =  "New\nline";
// // console.log(str3) /* used to create a new line with 
// // \n */

// // /* use to add \ sign in our string */
// // let str4 = "I'm containing a backslash : \\!";
// // console.log(str4);


// // /* Numbers */

// // /* big number using exponentials  */
// // let bigNum = 3e10;
// // console.log(bigNum);

// // /* decimal numbr */
// // let decNum = 23.4;
// // console.log(decNum);

// // /* Binary number */
// // let binaryNum = 0b100;
// // console.log(binaryNum);

// // /* Bigint number using n at the end */
// // let bigInt = 134514531n;
// // console.log(bigInt);

// // /* let result = bigInt + 1;  cause error*/
// // let result = bigInt + 1n;
// // console.log(result);


// // /* Boolean */

// // let bool1 = false;
// // console.log(bool1);

// // let bool2 = true;
// // console.log(bool2);


// // /* Symbol */

// // let str1 = 'Javascript is fun!';
// // let str22 = 'Javascript is fun!';
// // console.log(str1 === str22);

// // let sym1 = Symbol("Javascript is fun!");
// // let sym2 = Symbol("Javascript is fun!");
// // console.log(sym1 === sym2)
// // console.log(sym1 !== sym2);


// // /* Undefined */

// // let number;
// // console.log(number);

// // let undefinedString = undefined;/* to set undefined is a bad practice */
// // console.log(undefinedString);

// // /* Null */

// // let empty = null;
// // console.log(empty);


// // /*  Primitive values are
// // string
// // Number,
// // boolean
// // BigInt
// // Symbol
// // undefined
// // null
// // */

// // /* #####################
// //          part 2 
// //    #####################      */

// // /* type of */
// // // it help us to determine the type of data

// // let testVariable = 1;
// // variableTypeTest1 = typeof testVariable;
// // variableTypeTest2 = typeof(testVariable);
// // console.log(variableTypeTest1)
// // console.log(variableTypeTest2);

// // let str6 = "Hello";
// // let nr = 7;
// // let bigNr = 12345678901234n;
// // let bool = true;
// // let sym = Symbol("unique");
// // let undef = undefined;
// // let unknown = null;

// // console.log("str", typeof str6);
// // console.log("nr", typeof nr);
// // console.log("bigNr", typeof bigNr);
// // console.log("bool", typeof bool);
// // console.log("sym", typeof sym);
// // console.log("undef", typeof undef);
// // console.log("unknown", typeof unknown);

// // let name = 'Bisrat';
// // console.log(typeof name);
// // let age = 16;
// // console.log(typeof age);
// // let isStudent = true;
// // console.log(typeof isStudent);

// // /* Converting Data types */

// // let num1 = 1;
// // let num2 = '1';
// // console.log(num1 * num2);

// // let num3 = '2';
// // let num4 = 2;
// // console.log(num3 + num4);/* this result 22 because the plus sign also used to concatinate strings so
// // in this case we have string so it changes the number 2 to a string and when it concatenate it become 22; */


// // /* there are 3 conversion method 
// //  1. String() :- to convert to string
// //  2. Number() :- to convert to number
// //  3. Boolean():- to convert to boolean*/ 

// //  /* String():- it changes any value to a string; */ 

// //  /* Number():- tries to change a variable to a number but if that cannot work it returns NaN; */

// //  /* Boolean(): convert a value to true for everything except null, undefined, 0 , false , empty string and NaN */

// // let nrToStr = 5
// // console.log( typeof nrToStr)
// // nrToStr = String(nrToStr);
// // console.log(typeof nrToStr);

// // let strToBool = "any string will return true";
// // strToBool = Boolean(strToBool);
// // console.log(strToBool, typeof strToBool);

// // let nullToNr = null;
// // nullToNr = Number(nullToNr);
// // console.log('null', nullToNr, typeof nullToNr)

// // let stringToNr = '';
// // stringToNr = Number(stringToNr);
// // console.log(stringToNr , typeof stringToNr);

// // let strToNr2 = 'hello';
// // strToNr2 = Number(strToNr2);
// // console.log(strToNr2, typeof strToNr2)

// // let strToBool2 = 'false';
// // strToBool2 = Boolean(strToBool2);
// // console.log(strToBool, typeof strToBool2)


// // let strToBool3 = '';
// // strToBool3 = Boolean(strToBool3);
// // console.log(strToBool3, typeof strToBool3);

// // let number1 = 2;
// // let number2 = '2';
// // let result2 = number1 + Number(number2);
// // console.log(result2, typeof result2)

// /* #############################
//           OPERATORS */

// /*###############
//  Addition */

// // let nr1 = 3;
// // let nr2 = 4;
// // console.log(nr1 + nr2);

// // /* also use for concatinating strings */

// // let string1 = 'Hello ';
// // let string2 = 'World!';
// // let result3 = string1 + string2;
// // console.log(result3);

// /*####################
//  Subtraction */

// /* let nr1 = 20;
// let nr2 = 4;
// let str1 = 'Hello';
// let nr3 = 3;
// let result1 = nr1 - nr2;
// let result2 = str1 - nr3;
// console.log(result1, result2)
//  */

// /*######################
// Multiplication  */

// /* let nr1 = 15;
// let nr2 = 10;
// let str1 = 'Hi';
// let nr3 = 3;
// let result1 = nr1 * nr2;
// let result2 = str1 * nr3
// console.log(result1, result2) */

// /* ############################
// Division */

// /* let nr1 = 30;
// let nr2 =5;
// let result1 = nr1 / nr2;
// console.log(result1); */

// /* ##########################
// Exponentiation */

// /* means raising a certain base number to the power of the exponent  we use ** */

// /* let nr1 = 2;
// let nr2 = 3;
// let result = nr1 ** nr2;
// console.log(result) */

// /* if we want square root of a number */
// /* let nr1 = 100;
// let nr2 = 0.5;
// result = nr1 ** nr2;
// console.log(result) */


// /*#######################
//  MODULUS  */
// /* we use it to gain the remainder of sth divided by sth */

// /* let nr1 = 40;
// let nr2 = 6;
// let result = nr1 % nr2;
// console.log(`${nr1} % ${nr2} = ${result}`);

// let nr3  = 8;
// let nr4 = 2;
// let result2 = nr3 / nr4;
// let result1 = nr3 % nr4;
// console.log(`${nr3} % ${nr4} = ${result2}, remainder ${result1}`);
//  */

// /* #########################
// Uniary Operator: increament and decrement */
// /* 
// let nr1 = 1;
// nr1++;
// console.log(nr1);

// let nr2 = 4;
// nr2--;
// console.log(nr2);

// let nr3 = 5;
// console.log(--nr3); */

// // let n = 5
// // //console.log(n =+ 4);
// // console.log(n += 4);

// // let x = 2;
// // x += 2;
// // x -= 2;
// // x *= 6;
// // x /= 3;
// // x**=2;
// // x %= 3;
// // console.log(x);
// // let result = 3 + (4 * 2) / 8; 
// // console.log(result);

// // let firstNum = 5;
// // let secondNum = 10;
// // firstNum++;
// // secondNum--;
// // let total = ++firstNum + secondNum;
// // console.log(total);

// // let total2 = 500 + 100 / 5 + total--;

// let userName = "";
// let userAge = 0;
// let isPremiumUser = false;
// let score = 0;
// let lastResult = null;
// let settings;

// //userName = prompt('What is your name?');
// //userAge = Number(prompt('How old are you?'));

// score += 10;
// score -= 2;
// score *= 2;
// score /= 4;

// isPremiumUser = userAge > 18;
// console.log('\n Calculator Operations');

// //let num1 = Number(prompt('Enter first number for calculations:'))
// //let num2 = Number(prompt('Enter second number for calculations:'));

// let sum = num1 + num2;
// let difference = num1 - num2;
// let product = num1 * num2;
// let division = num1 / num2;
// let modulus  = num1 % num2;

// console.log(num1 + "+" + num2 +  "= " + sum);
// console.log(num1 + "-" + num2 +  "= " + difference);
// console.log(num1 + "*" + num2 +  "= "  + product);
// console.log(num1 + "/" + num2 + "= " + division)
// console.log(num1 + "%" + num2 + "= " + modulus);

// console.log("\n  ======== Logical Operator =============");

// let canVote = userAge >= 18;
// let hasHighScore = score > 100;

// console.log("Can vote And has high score", canVote && hasHighScore);
// console.log('Can vote or has high score', canVote || hasHighScore);
// console.log('Is not premium user', !isPremiumUser);


/* ###################################
Random guessing game*/
/* let randomNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;
const maxAttempts = 7;

console.log("\n🎮 WELCOME TO NUMBER GUESSING GAME!");
console.log("I am thinking a number between 1 and 100");
console.log(`You have ${maxAttempts} attempts to guess it`);

while(attempts < maxAttempts){
    let guess = Number(prompt(`Attempt ${attempts + 1} / ${maxAttempts}. Enter your guess:`))

    attempts++;

    if(guess === randomNumber){
        console.log('Correct! You guessed the number in ' + attempts + 'attempts!');

         break;
    } else if (guess < randomNumber && guess > 0 ){
        console.log('Too low! Try a higher number');
    } else if(guess > randomNumber && guess <= 100){
        console.log('Too high! Try a lower number');
    } else{
        console.log('please enter a valid number between 1 - 100');
        attempts--;

    }

    if(attempts === 3){
        if(randomNumber % 2 === 0){
            console.log('Hint: The number is even');
        } else{
            console.log('Hint: The number is odd')
        }
    };

    if(attempts >= maxAttempts ){
        console.log('Game over! The number was: ' + randomNumber);
    } */
    
    

    
//}






















