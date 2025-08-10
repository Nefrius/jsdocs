const button = document.getElementById("myButton");
const body = document.getElementById("body");
const outputText = document.getElementById("outputText");
const outputText2 = document.getElementById("outputText2");
const outputText3 = document.getElementById("outputText3");
const outputText4 = document.getElementById("outputText4");
const handleClick = () => {
  alert("Button clicked!");
  button.style.backgroundColor = "blue";
  body.style.backgroundColor = "lightblue";
};

/* let city = "Ankara"; */

// Numbers And NaN Started
const numberOne = 26;
const numberTwo = 36.5;
const sum = numberOne + numberTwo / 0;
const useNaN = NaN;
// Numbers And NaN Finished

let outputTextContent1 = () => {
  outputText.innerHTML = `Number : ${numberOne}`;
  outputText.innerHTML += `<br>Number : ${numberTwo}`;
  outputText.innerHTML += `<br>Number : ${sum}`;
  outputText.innerHTML += `<br>Number : ${useNaN}`;
};

outputTextContent1();

// Strings And Booleans Started
const stringOne = "Ahmet";
const stringTwo = "Merhaba, nasılsın?";
const stringThree = "Bugün hava çok güzel.";
const booleanTrue = true;
const booleanFalse = false;
// Strings And Booleans Finished
let outputTextContent2 = () => {
  outputText2.innerHTML += `<br>String : ${stringOne}`;
  outputText2.innerHTML += `<br>String : ${stringTwo}`;
  outputText2.innerHTML += `<br>String : ${stringThree}`;
};
outputTextContent2();

let outputTextContent3 = () => {
  outputText3.innerHTML += `<br>Boolean : ${booleanTrue}`;
  outputText3.innerHTML += `<br>Boolean : ${booleanFalse}`;
};

outputTextContent3();

const nullValue = null;
const undefinedValue = undefined;

let outputTextContent4 = () => {
  outputText4.innerHTML += `<br>Null Value : ${nullValue}`;
  outputText4.innerHTML += `<br>Undefined Value : ${undefinedValue}`;
};
outputTextContent4();

const outputText5 = document.getElementById("outputText5");

const animals = ["Cat", "Dog", "Bird"];
let outputTextContent5 = () => {
  outputText5.innerHTML += `<br>Animals: ${animals.join(", ")}`;
};

outputTextContent5();

const outputText6 = document.getElementById("outputText6");
const arrayTable = [
  ["Name", "Age", "City"],
  ["Alice", 30, "New York"],
  ["Bob", 25, "Los Angeles"],
  ["Charlie", 35, "Chicago"],
];

let outputTextContent6 = () => {
  outputText6.innerHTML += `<br>Array Table: <br>`;
  arrayTable.forEach((row) => {
    outputText6.innerHTML += row.join(", ") + "<br>";
  });
};

outputTextContent6();

const outputText7 = document.getElementById("outputText7");
const button1 = document.getElementById("errorButton");

const handleButtonClick = () => {
  button1.innerHTML = "Button clicked!";
  console.warn("This is a warning message!");
  console.error("This is an error message!");
  button1.style.backgroundColor = "yellow";
  button1.style.color = "black";
  button1.disabled = true;
  setTimeout(() => {
    button1.disabled = false;
    button1.style.backgroundColor = "#548aff";
    button1.style.color = "white";
    button1.innerHTML = "Show Error Messages";
  }, 2000);
};


const outputText8 = document.getElementById("outputText8");
const logButton = document.getElementById("logButton");

const handleLogButtonClick = () => {
  logButton.innerHTML = "Button clicked!";
  alert("This is an alert message!");
  const userInput = prompt("Please enter some text:");
  outputText8.innerHTML += `<br>User Input: ${userInput}`;
  logButton.style.backgroundColor = "yellow";
  logButton.style.color = "black";
  logButton.disabled = true;
  setTimeout(() => {
    logButton.disabled = false;
    logButton.style.backgroundColor = "#548aff";
    logButton.style.color = "white";
    logButton.innerHTML = "Show Error Messages";
  }, 2000);
};

