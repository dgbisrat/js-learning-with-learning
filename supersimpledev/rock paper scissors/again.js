const rockButton = document.querySelector('.rock-button');
const paperButton = document.querySelector('.paper-button');
const scissorsButton = document.querySelector('.scissors-button');
const resetScoreButton = document.querySelector('.reset-score-button');

rockButton.addEventListener('click', function (){
    playGame('rock');
})

paperButton.addEventListener('click', function(){
    playGame('paper');
})

scissorsButton.addEventListener('click', function(){
    playGame('scissors')
})

resetScoreButton.addEventListener('click', function(){
    resetGame();
})

        let scores = JSON.parse(localStorage.getItem('scores')) || {
            wins:  0,
            losses: 0,
            ties: 0
        }

        const finalResult = document.querySelector('.finalResult');
        const move = document.querySelector('.move')
        const values = document.querySelector('.values')
        values.innerHTML = `Wins : ${scores.wins}, Losses : ${scores.losses}, Ties : ${scores.ties}`
        console.log(JSON.parse(localStorage.getItem('scores')))

        function resetGame(){
             scores.wins = 0;
             scores.losses = 0;
             scores.ties = 0;
             values.innerHTML = `Wins : ${scores.wins}, Losses : ${scores.losses}, Ties : ${scores.ties}`;
             localStorage.removeItem("scores");
        }


        function pickComputerMove(){
            let randomNumber = Math.random();
            let computerMove;
            if(randomNumber >= 0 && randomNumber < 1/3){
                computerMove = 'rock'
            } else if(randomNumber >= 1/3 && randomNumber < 2/3){
                computerMove = 'paper'
            } else if (randomNumber >= 2/3 && randomNumber < 1){
                computerMove = 'scissors'
            };

            return computerMove;
        }

        function playGame(playerMove){
          let computerMove = pickComputerMove();
          let result;

          if(playerMove === 'rock'){
            if(computerMove === 'rock'){
                result = 'Tie.'
            } else if (computerMove === 'paper'){
                result = 'You lose.'
            } else if (computerMove === 'scissors'){
                result = 'You win.'
            }
          } else if(playerMove === 'paper'){
            if(computerMove === 'rock'){
                result = 'You win.'
            } else if(computerMove === 'paper'){
                result = 'Tie.'
            } else if (computerMove === 'scissors'){
                result = 'You lose.'
            }
          } else if(playerMove === 'scissors'){
            if(computerMove === 'rock'){
                result = 'You lose.'
            } else if(computerMove === 'paper'){
                result = 'You win.'
            } else if(computerMove === 'scissors'){
                result = 'Tie.'
            }
          }

          if(result === 'You win.'){
            scores.wins++
          } else if(result === 'You lose.'){
            scores.losses++;
          } else if(result === 'Tie.'){
            scores.ties++;
          }

          finalResult.innerHTML = result;
          move.innerHTML = `You 
        <img class="move-icon" src="img/${playerMove}-emoji.png" alt=""> 
        <img class="move-icon" src="img/${computerMove}-emoji.png" alt=""> 
        Computer`;
          values.innerHTML = `Wins : ${scores.wins}, Losses : ${scores.losses}, Ties : ${scores.ties}`

          localStorage.setItem('scores', JSON.stringify(scores));
       }
//           alert(`You move ${playerMove}. Computer move ${computerMove}. ${result}
// Wins : ${scores.wins}, Losses : ${scores.losses}, Ties : ${scores.ties}`)
//           return result;
//         