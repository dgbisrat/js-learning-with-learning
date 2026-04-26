# FUNCTION EXPRESSION 
FUNCTION EXPRESSION :- is a way to usually define a function in variable as expression form .

## WHAT DOES 'EXPRESSION' MEAN IN JS?

# EXPRESSION :- means any piece of code that produces a value;

# WHAT IS HOISTING
HOISTING : means js first look up the whole code before it runs it , 

& if there is a function and a variable , you donot need to worry about if you call a 
variable or a function before it create

but it only remembers the variable or the function exist not the value inside.

$ if we print them before we declare they print undefined because when js is in hoisting it hold the variable only like

var x; which means undefined if we do this
console.log(x): undefined
x = 5;
console.log(x): 5;