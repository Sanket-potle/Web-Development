// Math Method

const array = [1, 2, 3, 4, 5, 6]
const array1 = [11, 22, 33, 44, 55, 66]

console.log(Math.min(1, 2, 3, 4, 5, 6))
console.log(Math.max(11, 22, 33, 44, 55, 66))

console.log('Ans', Math.max(...array));

// spread Operator
// 1.Merge Array 
const result = ([...array, ...array1])
console.log('result', result);

// 2.Copy Array 
const copyArray = [...array]
console.log('result', copyArray);

// Random Value 
const randomvalue = Math.floor(Math.random() * 10 + 5)
console.log('Randomvalue', randomvalue);

const powerValue = Math.pow(3, 3)
console.log('powervalue', powerValue);

const sqrValue = Math.sqrt(25)
console.log('SquValue', sqrValue);

// Strign Methods 

const person = "I am developer & Designer developer & Artist developer"
const person2 = "I am developer & Artist"

console.log('person', person.length);
console.log('indexOf', person.indexOf('a'))
console.log('upper', person.toUpperCase())
console.log('Lower', person.toLowerCase())
console.log('replace', person.replace("developer & Designer", "Dancer & Artist"))

console.log('concat', person + "" + person2)
console.log('concat', person.concat("", person2))
console.log('search', person.search('am'))
console.log('match', person.match(/developer/g))

function funn() {
    const para1 = document.getElementById('para1').value
    // para1.textContent ="<h1>JavaScript</h1>"
    // para1.innerHTML = "<h1>HTML & CSS</h1>"
}


function fun1() {
    const Number1 = Number(document.getElementById('num1').value)
    const Number2 = Number(document.getElementById('num2').value)
    const operator = document.getElementById('operator').value
    const ans = document.getElementById('ans')

    // console.log('Number2', Number2)
    if (operator === "add") {
        ans.textContent = (Number1 + Number2)
    } else if (operator === "subtract") {
        ans.textContent = (Number1 - Number2)
    } else if (operator === "multiply") {
        ans.textContent = (Number1 * Number2)
    } else if (operator === "divide") {
        ans.textContent = (Number1 / Number2)
    } else {
        alert("Invalid Operator")
    }
}

function findresult() {
    let Result = document.getElementById('result').value;
    // Perform calculation and display result in the input field
    if (Result >= 35) {
        document.getElementById('result-message').textContent = "Pass";
    } else {
        document.getElementById('result-message').textContent = "Fail"
    }
}

// AGE Finder 
function showAge() {
    let age = document.getElementById('age').value
    if (age >= 50) {
        document.getElementById("print-age").innerHTML = "Senior Citizen"
    } else {
        document.getElementById("print-age").innerHTML = "Your Adult"
    }
}

// Password Validation
function storePassword() {
    let password = Number(document.getElementById("password").value)
    if (password === 1234) {
        document.getElementById("store-pass").innerText = "Correct Password"
    } else {
        document.getElementById("store-pass").innerText = "Wrong Password"
    }
}