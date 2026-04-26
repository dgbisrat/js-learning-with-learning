let rain = true;

if(rain){
    console.log('Taking my umberella when i go out outside!!')
} else{
    console.log('I can leave my umbrella  at home')
};

let expression = 'good'
if(expression){
    console.log(expression)
} else{
    console.log('It wasn\'t good ');
}

let age = 10;

if(age < 18){
    console.log('We\'re very sorry, but you can\'t get in under 18');
} else{
    console.log('Welcome')
}

let hasName = false;
console.log(hasName)

if(hasName){
    console.log('What is your name?');
}

if(!hasName){
    console.log('have you name?')
};

let person = 4;
let cost = 0;
let message;

if(person < 3){
    cost = 0
    message = 'Access is free'
} else if(person >= 3 && person < 12){
    cost = 5
    message = `Access is $${cost}`;
} else if ( person >= 12 && person  < 65){
    cost = 7
    message = `Access is $${cost}`;
} else if(person >= 65){
    cost = 10
    message = `Access is $${cost}`;
};

console.log(message);
console.log('Your total cost is $' + cost);


let userAge = 9;
let message2 ;

if(userAge >= 21){
    message = 'Entry confirmed, You can buy alcohol';
} else if(userAge >=  19){
    message = 'Entry confired, but purchase alcohol denied!'
} else{
    message = 'Entry denied, purchase also denied!!'
}

console.log(message);

age < 18 ? 'denied' : 'allowed';

age < 18 ? console.log('denied') : console.log('allowed');

let Id = false;
console.log(Id ? 'valid' : 'invalid');

let activity = 'Drive to work'
/* if(activity === "Get up") {
 console.log("It is 6:30AM");
} else if(activity === "Breakfast") {
 console.log("It is 7:00AM");
} else if(activity === "Drive to work") {
 console.log("It is 8:00AM");
} else if(activity === "Lunch") {
 console.log("It is 12.00PM");
} else if(activity === "Drive home") {
 console.log("It is 5:00PM")
} else if(activity === "Dinner") {
 console.log("It is 6:30PM");
}  */

switch(activity){
    case 'Get up':
        console.log("It is 6:30AM");
        break;
    case 'Breakfast':
        console.log("It is 7:00AM");
        break;
    case 'Drive to work':
         console.log("It is 8:00AM");
         break;
    case 'Lunch':
        console.log("It is 12.00PM");
        break;
    case 'Drive home':
         console.log("It is 5:00PM");
         break;
    case 'Dinner':
        console.log("It is 6:30PM");
        break;
    default: 
        console.log("I cannot determine what time is it");

}



