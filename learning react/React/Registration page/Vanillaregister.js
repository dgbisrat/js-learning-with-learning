const formContainer = document.querySelector('.form-container');

const formGroup = document.querySelector('.form-group');
const yourName = document.getElementById('yourName');
const fatherName = document.getElementById('fatherName');
const grandFatherName = document.getElementById('grandFatherName');
const phoneNumber = document.querySelector('#phoneNumber');
const EmailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const LocationInput = document.getElementById('location');
const birthDateInput = document.getElementById('birthdate');

formContainer.addEventListener('submit', function(e){
    e.preventDefault();

    checkRequired([
      yourName,
      fatherName,
      grandFatherName,
      phoneNumber,
      EmailInput,
      passwordInput,
      LocationInput,
      birthDateInput,
    ]);


});


function checkRequired(inputArray){

    let isEmpty = false;

    inputArray.forEach(input => {
        if(input.value.trim() === ''){
        
            isEmpty = true;
        }
    });

    if(isEmpty){
        alert('Please fill all of your fields.')
    }

}