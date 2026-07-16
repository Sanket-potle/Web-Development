console.log('1');

setTimeout(() => {
    console.log('Clicked')
}, 2000);

// const hello = setInterval(() => {
//     console.log('Calling');
// }, 4000);

// setTimeout(() => {
//     clearInterval(hello);
// }, 10000);

const timing = setTimeout(() => {
    console.log('Lorem ipsum dolor sit amet consectetur adipisicing elit. Minus, perferendis?')
}, 2000);

setTimeout(() => {
    clearTimeout(timing)
}, 5000)

function getData() {
    console.log('live-data-getting');
}
let statuss = 'pending'
const livematch = setInterval(() => {
    if (statuss === 'live') {
        getData()
    }
}, 5000)

if (statuss === 'pending') {
    clearInterval(livematch)
} else {
    getData()
}


let number = document.getElementById('number');

let a = "12"
let result = isNaN(a)
console.log(result);

// setInterval(() => {
//     console.log(new Date());
// },8000);

const timer = setInterval(() => {
    console.log("Hi");
}, 1000);
setTimeout(() => {
    clearInterval(timer);
}, 2000)









