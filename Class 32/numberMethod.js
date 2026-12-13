// 1.  Round a Number 
//  Round the number 4.7 using Math.round().

let num = 4.7;
console.log(Math.round(num));

// 2.  Ceil a Decimal 
//  Use Math.ceil() to round 5.3 up to the next whole number.

console.log(Math.ceil(5.3));


// 3.  Floor a Decimal 
//  Use Math.floor() to round 8.9 down to the previous whole number

console.log(Math.floor(8.9));


// 4.  Generate a Random Number (0–1) 
//  Create a function that returns a random number between 0 and 1 using Math.random()
let randomNumber = function () {
    console.log(Math.random() * 10);
}
randomNumber();


// 5.  Random Integer (0–9) 
//  Generate a random whole number between 0 and 9.
let random = Math.random() * 10;
console.log(Math.floor(random));

// console.log(Math.floor(Math.random() * 10));


// 6.  Random Integer (1–100) 
//  Generate a random integer between 1 and 100.
console.log(Math.ceil(Math.random() * 100));


// 7.  Convert String to Integer 
//  Use parseInt() to convert the string "42" into a number.
let stringNum = '42';
// console.log(stringNum);
console.log(parseInt(stringNum));


// 8.  Convert String to Float 
//  Use parseFloat() to convert "3.14159" into a floating point number.
let stringFloat = "3.14159";
console.log(parseFloat(stringFloat));


// 9.  Round User Input 
//  Take a number from a form input, round it, and display the result on the page.
let inp = document.querySelector("#inp");
let result = document.querySelector("#result");
let btn = document.querySelector("#click");

function display() {
    result.textContent = Math.round(inp.value);
    inp.value = "";
}

// 10. Dice Simulator
// Simulate a 6-sided dice roll (returns a number between 1 and 6).

function diceSimulator() {
    return Math.floor(Math.random() * 6) + 1;
}
let ansDice = diceSimulator();
console.log(ansDice);


// 11. Temperature Rounding 
//  Round a temperature value (e.g., 36.6) to the nearest integer using Math.round().
console.log(Math.round(36.6));


// 12. Ceil Shopping Price 
//  If the product price is $9.25, use Math.ceil() to charge the user $10.
let price = `${9.25}`;
let product = Math.ceil(price);
console.log(`$${product}`);


// 13. Parse and Add 
//  Convert two string numbers like "10" and "5.5" using parseInt() and parseFloat() and add them.

const intParse = parseInt("10");
const FloatParse = parseFloat("5.5");
console.log(intParse + FloatParse);


// 14. Random Even Number (2–20) 
//  Generate a random even number between 2 and 20.

const randomEven = Math.round(Math.random() * 20);
if (randomEven % 2 === 0) {
    console.log(randomEven);
}


// 15. Check if Parsed Value is a Number 
//  Write a function that checks if parseInt(input) is a valid number (not NaN).
let input = prompt("Enter a number");
function parse() {
    if (parseInt(input)) {
        alert(`${input} is a valid number`);
    } else {
        alert(`${input} not a number`);
    }
}

parse();



// 16. Round All Prices in Array 
//  Given an array of prices with decimals, return a new array with all prices rounded

let roundArr = [5.5, 7.3, 8.8, 10.3, 14.6];
let roundedArr = [];

function randomFunction() {

    for (let i = 0; i < roundArr.length; i++) {
        const element = Math.round(roundArr[i]);
        roundedArr.push(element);
    }
    return roundedArr
}

console.log(randomFunction());


// 17. Simulate Coin Toss 
//  Use Math.random() to simulate a coin toss that returns "Heads" or "Tails".
let toss = ["Heads", "Tails"];


let tossCoin = ()=> {
    let spinCoin = Math.floor(Math.random() * toss.length);
    let result = toss[spinCoin]

    return result;
}
let ans = tossCoin();
console.log(ans);


// 18. Random Integer within Range (Min–Max) 
//  Create a function that returns a random integer between any two numbers (inclusive).

function randomNumbers(min, max) {
    return Math.floor(Math.random() * (max - min) + min); 
}

console.log(randomNumbers(5, 10));


// 19. Extract Number from Text 
//  Use parseFloat() to extract the number from "Total: 45.90 USD".
let total = "Total: 45.90 USD";

console.log(parseFloat(total.slice(total.indexOf(":") + 1)));


// 20. Round to Nearest 0.5 
//  Given a decimal number, round it to the nearest 0.5 (e.g., 4.3 → 4.5, 4.1 → 4.0).
let nearest = 4.7;

let answer = Math.round(nearest * 2) / 2;
console.log(answer);