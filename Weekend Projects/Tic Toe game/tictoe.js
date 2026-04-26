const btnRef = document.querySelectorAll('.button-option');
let popupRef = document.querySelector('.popup');
let newGameBtn = document.querySelector('#new-game');
let restartBtn = document.querySelector('.restart');
let msgRef = document.getElementById('message');


let winingPattern = [[0,1,2],[0,3,6],[2,5,8],[6,7,8],[3,4,5],[1,4,7],[0,4,8],[2,4,6]]

let xTurn = true;
let count = 0;

// Disable all buttons
const disableButtons = () => {
    btnRef.forEach((element) => (element.disabled = true));

    // enable popup
    popupRef.classList.remove('hide');
}

// Enable all button for new game and restart 
const enableButtons = () => {
    btnRef.forEach(element => {
        element.innerHTML = '';
        element.disabled = false;
    });

    // disable popup
    popupRef.classList.add('hide')
};


// THis function executes when a player wins 
const winFunction = (letter) => {   
    disableButtons();

    if(letter == 'X'){
        msgRef.innerHTML = "&#x1F389; <br> 'X' Wins "
    } else{
        msgRef.innerHTML = "&#x1F389; <br> 'O' Wins ";
    }
}

//FUnction for draw

const drawFunction = () => {
    disableButtons();
    msgRef.innerHTML = "&#x1F60E; <br> It's a Draw"
}

// New Game 
newGameBtn.addEventListener('click', () => {
    count = 0;
    enableButtons();
});

restartBtn.addEventListener('click', () => {
    enableButtons();
    count = 0;
});


// win logic 
const winChecker = () => {
    //loop through all win patterns 

    for(let i of winingPattern){
        let [element1, element2, element3] = [
          btnRef[i[0]].innerText,
          btnRef[i[1]].innerText,
          btnRef[i[2]].innerText

        ];
        if(element1 != '' && element2 != '' && element3 != ''){
            if(element1 == element2 && element2 == element3){
                winFunction(element1)
            }
        }
    }
};




btnRef.forEach((element) => {
    element.addEventListener('click', () => {
        if(xTurn ){
            xTurn = false;
            //display x
            element.innerText = "X"
            element.disabled = true;
        } else{
            xTurn = true;
            // Display
            element.innerText = 'O';
            element.disabled = true;
        };

        count++;

        if(count == 9){
            // draw since there are a total of 9 moves
            drawFunction();
        }

        // 

        winChecker()
    });
});

// Enable buttons and enable popups on page load
window.onload= enableButtons;