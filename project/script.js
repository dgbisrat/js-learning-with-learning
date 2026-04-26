// Welcome to your JavaScript project!

// Step 1: Get elements from HTML
const button = document.getElementById("myButton");
const output = document.getElementById("output");
const title = document.getElementById("title");

// Step 2: Add click event to button
button.addEventListener("click", function () {
  // This runs when button is clicked
  output.textContent = "Button was clicked!";
  title.style.color = "red";
});

// Your code goes below this line:
// ------------------------------------------------------------
