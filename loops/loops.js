/* let maxNumber = 20;
let randomNumber = Math.floor(Math.random() * maxNumber) + 1;
let correct = false;
let maxGuess = 5;
let attempts = 0;

console.log('GUESSING GAME');
console.log('YOU HAVE 5 ATTEMPTS USE IT CARE FULLY');
while (!correct){

    if(attempts < maxGuess){
      let guess = Number(prompt("Guess a number between 0 - 20"));
      attempts++
      if (guess === randomNumber) {
        console.log("🎉Correct! You guessed the number");
        correct = true;
      } else if (guess > randomNumber) {
        console.log("Too high! Try a lower number");
      } else {
        console.log("Too low! Try a higer number");
      }

      if(attempts > 2){
        if(randomNumber % 2 === 0){
            console.log('The number is even!')
        } else{
            console.log('The number is odd!')
        }
      }
    }
}

    

     */


let maxNumber = 20;
let secretNumber = Math.floor(Math.random() * maxNumber) + 1;
let maxAttempts = 5;
let attempts = 0;
let guessedCorrectly = false;


console.log('Welcome to guessing Game!');
console.log('I picked a number between 1 and 20 ');
console.log('You have 5 attempts ... Good luck \n');

while(!guessedCorrectly && attempts < maxAttempts){
    let guess = Number(prompt('Enter your guess (1-20'));
    
    if(!guess || guess < 1 || guess > 20){
        console.log("⚠️ Please enter a valid number between 1 - 20 ");
        continue;
    }

    attempts++

    if(guess === secretNumber){
        console.log(`🎉 AMAZING! You guess it in ${attempts} attempt(s)!`);
        guessedCorrectly = true;
        break;
    }

    if(guess > secretNumber){
        console.log("📉 Too high!");
    } else{
        console.log("📈 Too low!");
    }

    console.log(`Attempts left ${maxAttempts - attempts}`);

    if(attempts === 3){
        if(secretNumber % 2 === 0){
            console.log("💡Hint: The number is EVEN!");
        } else{
            console.log("💡Hint: The number is ODD!");
        }
    }
}

if(!guessedCorrectly){
    console.log(`😢 Game Over! The number was ${secretNumber}.`);
}