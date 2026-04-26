            /* function appStatus(width, height) {
            console.log(width * height);
            }

            let price =  appStatus(4, 5);


            console.log(price / 10)
                                    */

function calculatePerimeter(width, height) {
  let perimeter = 2 * width + 2 * height;
  console.log(perimeter);

  /*  ******return : undefined******* , this undefined send to where the function called because the return keyword decides the value of the function  we donot return what we want , if the function value become this and teh variable holds undefined , if we console it we get undefined. */
}

let totalPerimeter = calculatePerimeter(1, 2);
console.log(totalPerimeter);

        /* how it work

        first see() function run , when  it run 
        result = 3 * 4 , which is 12
        then console.log(12)
        the function ends 
        inside end of every function we have return 

        function see(){
            let result = 12;
            console.log(result);

            return : undefined;
        }
            
        this whole function store in x  but the value of this whole function is 
        undefined 
        so x becomes x = undefined 
        */

        /* 
            1. `let x = test();` → JS **calls the function** `test()` first.

            2. Inside `test()`:

            ```js
            let result = 5 * 4;
            console.log(result); // prints 20
            ```

            * `result` is calculated → **20**
            * `console.log(result)` shows 20 in the console

            3. Function reaches the **end**.

            * Every function **always has a return**.
            * Since we **didn’t write `return`**, JS automatically does:

                ```js
                return undefined;
                ```

            4. That `undefined` is what gets stored in `x`:

            ```js
            let x = test(); // x = undefined
            ```

            5. Finally, `console.log(x)` prints:

            ```
            undefined
            ```

            ---

            ### 💡 Mental picture

            Think of it like this:

            * **Function = a little box**
            * `console.log` → shows the value inside the box **through a window**
            * `return` → **hands the value out of the box** to the outside
            * No `return` → box hands out `undefined` automatically

            ---

            If you want, I can make a **small diagram showing the flow** from inside the function → return → outside variable, which makes it *super easy to visualize*.

            Do you want me to do that?

        */

function calculateFinalPrice(price, itemName) {
  let taxRate = 0.1;
  let discount = 0.2;
  let deliveryFee = 5;

  let total = Math.round((price * (1 - discount) * (1 + taxRate) + deliveryFee));

  return total;
}

let shoesCost = calculateFinalPrice(80, "Shoes");
let penCost = calculateFinalPrice(60, "pen");

let grandTotal = shoesCost + penCost;
console.log(grandTotal)
