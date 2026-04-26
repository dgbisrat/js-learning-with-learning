let blue = document.querySelector('.blue');
let red = document.querySelector('.red');
let green = document.querySelector('.green');

function blueBg(){
  blue.addEventListener("click", function () {
    document.body.style.backgroundColor = "blue";
  });
};

function redBg(){
  red.addEventListener("click", function () {
    document.body.style.backgroundColor = "red";
  });
}

function greenBg(){
  green.addEventListener("click", function () {
    document.body.style.backgroundColor = "green";
  });
}