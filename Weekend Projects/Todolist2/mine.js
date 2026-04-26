const inputBox = document.querySelector('#input-box');
const addButton = document.querySelector('.button');
const listContainer = document.querySelector('.list-container');
const displayCount = document.querySelector('.tasks-num')

let count = 0;
function addTask(){
    if(inputBox.value === ''){
        alert('You must write something!');
    } else{
        let li = document.createElement('li');
        li.innerHTML = inputBox.value;
        listContainer.appendChild(li);

        let span = document.createElement('span');
        span.innerHTML = '\u00d7'
        li.appendChild(span);
    
        saveData();
        updateCount();

    }

    inputBox.value = '';

}


listContainer.addEventListener('click', function(e){
    if(e.target.tagName === 'LI'){
        e.target.classList.toggle('checked');
        saveData();
    } else if(e.target.tagName === 'SPAN'){
        e.target.parentElement.remove();

        saveData();
        updateCount();
    }
});

inputBox.addEventListener('keypress', function(e){
    if(e.key === 'Enter'){
        addTask();
    }
})

function saveData(){
    localStorage.setItem('tasks', listContainer.innerHTML)
}

function updateCount(){
    let count = listContainer.querySelectorAll('li').length;
    displayCount.innerHTML = count;
}

function showTasks(){
    listContainer.innerHTML = localStorage.getItem('tasks');
}
showTasks()
updateCount();