/* let randomNumber = Math.random();
console.log(randomNumber);

randomNumber = randomNumber * 5;
console.log(randomNumber);

randomNumber = Math.floor(randomNumber);
console.log(randomNumber);

let askUser = prompt('Say something ');
let message;

switch(randomNumber){
    case 1:
        message = "you're what you think!";
        break;    
    case 2:
        message =  "believe in yourself";
        break
    case 3:
        message = "You are strong enough";
        break;
    case 4:
        message = "No one save your life,but you can";
        break;
    case 5:
        message = "Build dicipline";
            default:
        message = 'You didn\'t say anything';
                break;
}

console.log(askUser + " = " +message); */



/* let age = 15;

switch (age){
    case age > 10:
    case age < 20:
        console.log('You\'re teenager');

    default:
        console.log('hey')
} */



/* let  grade = (prompt('Write your grades (A,B,C,D,F,)')).toUpperCase(); */
let  grade = 'F';

switch(grade){
    case 'F':
    case 'D':
        console.log('You\'ve failed');
        break;

    case 'C':
    case 'B':
        console.log('You\'ve passed');
        break;
    case 'A':
        console.log("Nice!");
        break;

    default:
        console.log('I do not know this grade')
};


/* let  prize = Number(prompt('Set value between 0-10'));
let message = 'My selection: ';

let randomNumber = Math.random();
randomNumber = randomNumber * 10;
randomNumber = Math.floor(randomNumber);

switch(prize){
    case 1:
        console.log('hi')
    case 2:
        console.log('')
    case 3:
    case 4:
    case 5:
    case 6:
    case 7:
    case 8:
    case 9:
    case 10:
    default:
} */


/* Guess number  */
/* let randomNumber = Math.random();
randomNumber = randomNumber * 10;
randomNumber = Math.floor(randomNumber);

let guess = 0;
let maxGuess = 3;
let user = Number(prompt('guess the number between 0-10: '));


if(randomNumber === user){
    console.log('Correct');
    guess++;
} else if (user > 10 || user < 0){
    console.log('Please enter the correct number')
    guess--;
} else if(guess >= maxGuess){
    console.log('You have failed!');
} */


/*#####################################
 Evaluating a number game */

 /* let randomNumber = Math.random();
 randomNumber = randomNumber * 10;
 randomNumber = Math.floor(randomNumber);

let userInput = Number(prompt('Enter a number between 0-10'));

if(userInput > randomNumber){
    console.log("Greater than dynamic number");
} else if(userInput < randomNumber){
    console.log('Less than dynamic number');
} else if(userInput === randomNumber){
    console.log('Equal to dynamic number');
}
 */


/* ######################################
Friend checker game */

/* let userInput = (prompt('Enter your\'re name')).toUpperCase();

switch(userInput){
    case 'ASRES':
        console.log('You\'re my friend');
        break;
    case 'ADONAY':
        console.log('You\'re My friend');
        break;
    default:
        console.log('I don\'t know you');
}; */

/* ###############################################
          Rock paper scissor */

/* let array = [Rock, Paper, Scissors]; */
/* let randomNumber = Math.random();
let computerMove;

if(randomNumber < 1/3){
    computerMove = 'Rock';
} else if (randomNumber >= 1/3 && randomNumber < 2/3){
    computerMove = 'Paper';
} else if (randomNumber >= 2/3 && randomNumber < 1){
    computerMove = 'Scissors'
}

function rock(){
  if(computerMove === 'Rock'){
    console.log('Tie');
  } else if(computerMove === 'Paper'){
    console.log('You lost');
  } else if(computerMove === 'Scissors'){
    console.log('You win');
  }
}

function paper(){
  if(computerMove === 'Rock'){
    console.log('Tie');
  } else if(computerMove === 'Paper'){
    console.log('You lost');
  } else if(computerMove === 'Scissors'){
    console.log('You win');
  }
}

function scissors(){
  if(computerMove === 'Rock'){
    console.log('Tie');
  } else if(computerMove === 'Paper'){
    console.log('You lost');
  } else if(computerMove === 'Scissors'){
    console.log('You win');
  }
}

 */


/* ###################################
###### Rock paper scissors  */
 let randomNumber = Math.random();
 let computerMove;
 let result;

function computerMove(){
    if (randomNumber < 1 / 3) {
      computerMove = "rock";
    } else if (randomNumber >= 1 / 3 && randomNumber < 2 / 3) {
      computerMove = "paper";
    } else if (randomNumber >= 2 / 3 && randomNumber < 1) {
      computerMove = "scissors";
    }
}
