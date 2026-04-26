const inputBox = document.querySelector('#input-box');
const listContainer = document.querySelector('.list-container');
const displayCount = document.querySelector('.count');


let counter= 0;

function addTask(){
    if(inputBox.value === ''){
        alert('You must write something!');
    } else if(inputBox.value === Number(inputBox.value)){
        alert('Please Enter Text')
    } else{
        let li = document.createElement('li');
        li.innerHTML = inputBox.value;
        listContainer.appendChild(li);
    
        
        let span = document.createElement('SPAN');
        span.innerHTML = '\u00d7';
        li.appendChild(span);

        
        ++counter;
        displayCount.innerHTML = counter;

    }

    inputBox.value = ''
       localStorage.setItem('data', listContainer.innerHTML);
       localStorage.setItem('score', displayCount.innerHTML);
}

listContainer.addEventListener('click', function(e){
    if(e.target.tagName === 'LI'){
        e.target.classList.toggle('checked');
        localStorage.setItem("data", listContainer.innerHTML);
    } else if(e.target.tagName === 'SPAN'){
        e.target.parentElement.remove();
        if(counter > 0){
            --counter;
            displayCount.innerHTML = counter;
            
        }
        
        localStorage.setItem("data", listContainer.innerHTML);
        localStorage.setItem('score', displayCount.innerHTML);
    }
    
});

listContainer.innerHTML = localStorage.getItem('data') || '';
counter = listContainer.querySelectorAll('li').length;
displayCount.innerHTML = counter;

inputBox.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    addTask();
  }
});
