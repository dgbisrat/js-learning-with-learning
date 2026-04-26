/* let weight = 80;
/* let height = 175;
let gender = "M";
let bmiCategory;  */

//let firstName = 'Bisrat';
/* let lastName = 'Shimelis'; */
//let middleName = null;

/* let name = prompt('Enter your name')
let lastName = prompt('Enter your last name');
let age = parseInt(prompt('Enter your age')); */
// let weight = parseInt(prompt('Enter your weight'));
// let height = parseFloat(prompt('Enter your height'));
// let gender = prompt('Enter your gender as M or F');
// let bmiCategory;


// Body mass index calculator

/* let weight = parseFloat(prompt('Enter your weight in kg'));
let height = ((parseFloat(prompt('Enter your height in cm')))  / 100).toFixed(2);
let BMI = (weight / (height)**2).toFixed(2);
console.log(BMI); */

/* let firstName = prompt('Enter your name ');
let lastName = prompt('Enter your last name');
let fullName = firstName + lastName;
console.log(fullName); */

/* let firstName = 'Bisrat';
let lastName = 'Shimelis';
let age = 16;
let currentYear = '2026';
let city = 'Ethiopia'

console.log(firstName + age);
console.log(firstName * age);
console.log('32' * 4);
console.log(currentYear - age);

console.log(`I am ${firstName} ${lastName} I live in ${city} and I am ${age} year old.`);
console.log('I am ' + firstName + ' ' + lastName + 'and I live in ' + city + 'and I am ' + age + 'Year old' );

let product = 'Laptop';
let price = 1000;
let tax = 100;

console.log(`The ${product} is $${price} but with $${tax} it will be $${price + tax}`) */

/* let x = 3;
console.log(x += 2);
console.log(x -= 3);
console.log(x *= 2);
console.log(x /= 2);
console.log(x %= 2);
console.log(x **= 2); */

// let totalPrice = 0;

// console.log(totalPrice)

// Addition 
// totalPrice += 15;
// totalPrice += 25;
// totalPrice += 30;

// Subtraction

// totalPrice -= 10;
// totalPrice -= 15;

// Multiplicaton

// totalPrice *= 10;

// Division
//totalPrice /= 10;

// modulus

//totalPrice %= 3;

// exponential

//totalPrice **= 10;


//console.log(totalPrice)


//let x = 1;

// Relational comparison
/* console.log(x > 1);
console.log(x < 1);
console.log(x >= 1);
console.log(x <= 1); */

// Equality operator
/* console.log( x == '1');
console.log( x === '1');
console.log( x != 1);
console.log( x !== 1)
console.log( x !== '1');
console.log(x != 1) */


/* document.addEventListener("DOMContentLoaded", function () {
  document.querySelector(".hello").addEventListener("click", function () {
    alert("Hello again bisrat");
  });
});

console.log('The program is working well!')

let a = 'Hello';
console.log(a);
a[0] = 'Y'
console.log(a);
a[2] = 'hi' 
console.log(a)

let arr = [1,2,3,4];
console.log(arr);
arr[0] = 9;
console.log(arr)


let name = 'Bisrat';
console.log(name);

name = 'Asres';
console.log(name);

const city = 'Ethiopia';
console.log(city);


let bisrat = 'name';
console.log(bisrat);

bisrat = 'Asres';
console.log(bisrat);


const variable2 = 'how';
console.log(variable2);


console.log(variable2); */



/* Ticket price 
 up to 12: $10
 standard 20$ 
 65 and above  $12
 */

/*  let age = 8;
 let ticketPrice;

if(age >= 12 && age > 0){
    ticketPrice = 10;
    console.log(`Ticket price is $${ticketPrice}`);
} else if(age >= 65 ){
    ticketPrice = 12;
    console.log(`Ticket price is $${ticketPrice}`);
} else{
    ticketPrice = 20;
    console.log(`Ticket price is $${ticketPrice}`);
}


let darkMode = true;

if(darkMode === true){
    console.log('Show dark mode');
};

let userLoggedIn = false;

if(userLoggedIn === true){
    console.log('Yes user Loggedin');
} else{
    console.log('User donot logged in.');
} */


// Logical Operators
/* 
let isPaidUser = true;
let isVerifiedUser = true;
let age = 20;

if(age >= 13 && isPaidUser === true && isVerifiedUser === true){
    console.log('Access granted for premium content');
} else if (isVerifiedUser === true || isPaidUser === true){
    console.log('Access free content');
} else if(!isVerifiedUser === true){
    console.log('Please verify your account!')
} else{
    console.log('Access denied!');
}
 */

// TRUTHY AND FALSY VALUES

/* let coupon = 'NEWYEAR20';

if(coupon){
    console.log(`Applying coupon code ${coupon}`);
} else{
    console.log('No coupon entered');
} */

// Example 1
/* let darkMode = true;

if(darkMode){
    console.log('Show darkmode');
}

let isPass = false;

if(isPass){
    console.log('You passed');
} else{
    console.log('You failed!');
}


console.log(Boolean(0));
console.log(Boolean('0'));
console.log(Boolean([]));
console.log(Boolean({}));
console.log(Boolean(null));

let name = '';
let score = 10

if(name){
    console.log('Hello' + name);
} else{
    console.log('No name provided');
}

if(score){
    console.log('Score exists');
} else{
    console.log('Score is missing');
}

let user = null;
let defaultUser = 'Guest';

let currentUser = user || defaultUser;
console.log(currentUser);

let array =  [] && 'Array exists';
console.log(array);
 */

//############################
//    TRENARY OPERATOR

//############################
// binary means in if statement either on of them is correct
/* in if statement binary operators are condition that use if and else for that binary number there is a simple way to do that, that is TERNARY OPERATOR */

// IF THERE IS YES OR NO IF STATEMENT WE CAN USE TERNARY OPERATOR 

/* let speed = 70;
let speedLimit = 60;

if(speed > speedLimit){
    console.log('Speeding, need punishment!');
} else{
    console.log('Normal(under the limit)');
}

let message = speed > speedLimit
  ? "Speeding, need punishment!"
  : "Normal(under the limit)";

console.log(message);

let cartItems = 1;

let message2 = cartItems ? 'You have items in your cart' : 'Your cart is empty';
console.log(message2);

let isMember = true;
let hasCoupon = true;

let discountMessage = isMember && hasCoupon ? '20% discount' : 'No discount'
console.log(discountMessage);

let age = 18;

let access = age > 13 ? 'You can watch films' : "You're child";
console.log(access) */

//####################################

//       SWITCH KEYWORD

//####################################

/* let name = 'Ermiyas';

switch(name){
    case 'Asres':
        console.log("He's your freind");
        break;

    case 'Bisrat':
        console.log("You are");
        break;
    default :
        console.log('Unknown name');
} */

/* let userRole = 'admin';

switch (userRole){
    case 'admin':
        console.log('Redirect to admin dashboard');
        break;

    case 'editor':
        console.log('Redirect to the editing dashboard');
        break;
    
    case 'subscriber':
        console.log('Redirect to user dashboard');
        break;
    
    default :
        console.log('Redirect to login page')
}; */

//#######################################
/* 
                TYPE OF OPERATOR
*/
//#######################################

/* type of operator used to check if the variable exist before using it  without causing an error */


/* if(address === undefined){
    console.log('Variable is undefined');
}  
    instead doing like this it throw an error we shoold use type of operator*/

/* if(typeof address === 'undefined'){
    console.log(`Variable is undefined`)
}

let age = 12
let name = 'Bisrat';
let isStudent = true; */

//console.log(typeof age); //' we get string number'
//console.log(typeof name);  // we get string string;
//console.log(typeof isStudent); // we get string boolean

/* testVariable = 1;
variableTypeTest1 = typeof testVariable;
variableTypeTest2 = typeof(testVariable);
console.log(variableTypeTest1)
console.log(variableTypeTest2) */
/* 
let str = "Hello";
let nr = 7;
let bigNr = 12345678901234n;
let bool = true;
let sym = Symbol("unique");
let undef = undefined;
let unknown = null;

console.log("str", typeof str);
console.log("nr", typeof nr);
console.log("bigNr", typeof bigNr);
console.log("bool", typeof bool);
console.log("sym", typeof sym);
console.log("undef", typeof undef);
console.log("unknown", typeof unknown); */


//####################################

//         FUNCTIONS

//####################################

/* function congratulate(user, day){
    console.log(`Congratulation! ${user} on your ${day} achievement!`);
} 

let steps = 12000;
let workoutTime = 60;

if(steps > 10000){
     congratulate('Bisrat','Monday');
} 

if(workoutTime > 30){
    congratulate('Asres','Tuesday');
} */


/* 
function hi(user){
    let user = prompt('What is your name')

    if(steps > 10000){
        congratulate(user);
    }
}   it throw an error because i am giving a variable user to a function and also creating a variable user that asks user this throw an error "the variable already declared"*/


/* function hi(user){
    console.log(`Hi ${user}`);
}

hi('Bisrat');
 */


/* function createPet(type, name, color){
    console.log(`You created a ${color} ${type} named ${name}!`);
}

createPet('dog','Spot','brown');
createPet('cat','lisa','pink');


function pizzaMaker(size, topping, cheese){
    console.log(`Making a ${size} of pizza with ${topping} and ${cheese} cheese!`);
}

pizzaMaker('large', 'pepperoni','mozzarella');
 */



/* function calculateFinalPrice(price, itemName){
    let taxRate = 0.1;
    let discount  = 0.2;
    let deliveryFee = 5;

    let total = ((price * (1 - discount)) * (1 + taxRate) + deliveryFee ).toFixed(2); 

    console.log(`Final price for ${itemName} is $${total}`)
}

calculateFinalPrice(80,'Shoes')
calculateFinalPrice(60,'pen');

function canBuy(money, price){
    let enoughMoney = money > price ? 'You can buy it!' : 'Not enough money';
    console.log(enoughMoney);

}

canBuy(13,13)
canBuy(13,10);

function checkPass(score){
    let value ;
    if(score >= 50){
        value = 'Passed'
    } else{
        value = 'Failed';
    }

    console.log(value);
}

checkPass(34);
checkPass(50);


function batteryStatus(percent){
    let answer;
    if(percent >= 20){
        answer = 'Battery Okay';
    } else{
        answer = 'Low Battery'
    }

    console.log(answer)
}

batteryStatus(12);
batteryStatus(45);


function canPlay(homeworkDone){
    if(homeworkDone){
        console.log('You can play')
    } else{
        console.log('First finish your homework!');
    }
}

canPlay(true)
canPlay(false) */



/* function appStatus2(width, height){
    return width * height;
} */