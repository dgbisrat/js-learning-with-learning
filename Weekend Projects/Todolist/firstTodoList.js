const inputBox = document.querySelector('#input-box');
const listContainer = document.querySelector('.list-container');

const displayCount = document.querySelector('.count');

let counter = 0

function addTask(){
    if(inputBox.value === ''){
        alert('You must write something!');
    } else{
        displayCount.innerHTML = 0;
        let li = document.createElement('li');
        li.innerHTML = inputBox.value;
        listContainer.appendChild(li);

        let span = document.createElement('span');
        span.innerHTML = '\u00d7';
        li.appendChild(span)
    
         counter++;

         displayCount.innerHTML = counter;
     
        
       
       
    }

    inputBox.value = "";

    localStorage.setItem('data', listContainer.innerHTML);
     localStorage.setItem('score', displayCount.innerHTML)
}

listContainer.addEventListener('click', function(e){
    if(e.target.tagName === 'LI'){
        e.target.classList.toggle('checked');
        localStorage.setItem('data', listContainer.innerHTML);
    } else if(e.target.tagName === 'SPAN'){
        e.target.parentElement.remove();
        counter--;
        displayCount.innerHTML = counter;

    
    }

    localStorage.setItem('data', listContainer.innerHTML );
    localStorage.setItem('score', displayCount.innerHTML);
});


inputBox.addEventListener('keypress', function(e){
    if(e.key === 'Enter'){
        addTask();
    }
});


listContainer.innerHTML = localStorage.getItem('data');
displayCount.innerHTML = localStorage.getItem('score');