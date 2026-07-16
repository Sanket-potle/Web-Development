// Class in JS 
class employee {
    constructor(name, age) {
        this.n1 = name;
        this.age1 = age;
    }
    information() {
        console.log(`Hello my name is ${this.n1} and age is ${this.age1}`)
    }
}
const name = new employee('Sanket', 25)
const name2 = new employee('Test', 33)

name.information()
name2.information()


// Promise 

// const promisess = new Promise ((resolve, reject)=> {
//     let success = true;
//     if (success){
//         resolve("Successfull");
//     } else{
//         reject("Rejected");
//     }
// });

// console.log('response', promisess)

// promisess
// .then((success)=>{
//     console.log("Sucess");
// })
// .catch((error)=>{
//     console.log("Rejected");
// });

// Api's Fetching with .then and catch
const id = 34;

function fetchapi() {
    fetch(`https://dummyjson.com/products/${id}`)
        .then((response) => response.json())
        .then((data) => {
            console.log('data', data)
        }).catch((erroe) => {
            console.log('error', error)
        })
}

fetchapi();