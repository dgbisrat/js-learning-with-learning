const button = document.querySelector('.toggle');

if(localStorage.getItem('mode') === 'light'){
    document.body.classList.add('light-mode');
}

button.addEventListener('click', function(){
    document.body.classList.toggle('light-mode');

    if(document.body.classList.contains('light-mode')){
        localStorage.setItem('mode', 'light');
         button.src = "iconss/moon.png";

    } else{
        localStorage.setItem('mode','dark');
        
         button.src = "iconss/sun.png";
       
    }
})
