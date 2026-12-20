

// JAVASCRIPT NUMBER PROBLEMS (1 - 20)



// 1. Round a Number
// Question: Round 4.7 using Math.round()

function roundNumber(num) {
    return Math.round(num);
}
console.log("1.", roundNumber(4.7));


// 2. Ceil a Decimal
// Question: Round 5.3 up using Math.ceil()

function ceilNumber(num) {
    return Math.ceil(num);
}
console.log("2.", ceilNumber(5.3));


// 3. Floor a Decimal
// Question: Round 8.9 down using Math.floor()

function floorNumber(num) {
    return Math.floor(num);
}
console.log("3.", floorNumber(8.9));


// 4. Generate a Random Number (0–1)
// Question: Generate random number using Math.random()

function randomNumber() {
    return Math.random();
}
console.log("4.", randomNumber());


// 5. Random Integer (0–9)
// Question: Generate random whole number between 0 and 9

function randomZeroToNine() {
    return Math.floor(Math.random() * 10);
}
console.log("5.", randomZeroToNine());


// 6. Random Integer (1–100)
// Question: Generate random integer between 1 and 100

function randomOneToHundred() {
    return Math.floor(Math.random() * 100) + 1;
}
console.log("6.", randomOneToHundred());


// 7. Convert String to Integer
// Question: Convert "42" into a number using parseInt()

function convertInteger(text) {
    return parseInt(text);
}
console.log("7.", convertInteger("42"));


// 8. Convert String to Float
// Question: Convert "3.14159" using parseFloat()

function convertFloat(text) {
    return parseFloat(text);
}
console.log("8.", convertFloat("3.14159"));


// 9. Round User Input
// Question: Take a number from input and display rounded result

// HTML:
// <input id="numberInput" type="number">
// <button onclick="roundInput()">Round</button>
// <p id="result"></p>

function roundInput() {
    let value = document.getElementById("numberInput").value;
    let rounded = Math.round(Number(value));

    document.getElementById("result").textContent = rounded;
}


// 10. Dice Simulator
// Question: Generate a dice number between 1 and 6

function diceRoll() {
    return Math.floor(Math.random() * 6) + 1;
}
console.log("10.", diceRoll());


// 11. Temperature Rounding
// Question: Round 36.6 to nearest integer

function roundTemperature(temp) {
    return Math.round(temp);
}
console.log("11.", roundTemperature(36.6));


// 12. Ceil Shopping Price
// Question: Round $9.25 up to $10

function shoppingPrice(price) {
    return Math.ceil(price);
}
console.log("12.", shoppingPrice(9.25));


// 13. Parse and Add
// Question: Convert "10" and "5.5" and add them

function parseAndAdd(num1, num2) {
    return parseInt(num1) + parseFloat(num2);
}
console.log("13.", parseAndAdd("10", "5.5"));


// 14. Random Even Number (2–20)
// Question: Generate random even number between 2 and 20

function randomEven() {
    return (Math.floor(Math.random() * 10) + 1) * 2;
}
console.log("14.", randomEven());


// 15. Check if Parsed Value is a Number
// Question: Check whether parseInt() returns a valid number

function checkParsedNumber(input) {
    return !Number.isNaN(parseInt(input));
}
console.log("15.", checkParsedNumber("123"));


// 16. Round All Prices in Array
// Question: Round every price in an array

function roundPrices(prices) {
    return prices.map(price => Math.round(price));
}
console.log("16.", roundPrices([10.5, 20.7, 30.2, 40.9]));


// 17. Simulate Coin Toss
// Question: Return Heads or Tails randomly

function coinToss() {
    return Math.random() < 0.5 ? "Heads" : "Tails";
}
console.log("17.", coinToss());


// 18. Random Integer within Range (Min–Max)
// Question: Generate random integer between any two numbers

function randomRange(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
console.log("18.", randomRange(10, 50));


// 19. Extract Number from Text
// Question: Extract 45.90 from "Total: 45.90 USD"

function extractNumber(text) {
    return parseFloat(text.replace(/[^0-9.-]/g, ""));
}
console.log("19.", extractNumber("Total: 45.90 USD"));


// 20. Round to Nearest 0.5
// Question: Round 4.3 to nearest 0.5

function roundToHalf(num) {
    return Math.round(num * 2) / 2;
}
console.log("20.", roundToHalf(4.3));





// arsalancodehub-prog
