// function calculateArea(width, height){
//     return width * height;
// }

/*     const calculateArea = function(width, height){

        return width * height;
    }

    console.log(x);
    var x = 5 */

const button = document.querySelector('#btn');

const btn = function(){
    console.log('Clicked')
}

button.addEventListener('click', btn());
