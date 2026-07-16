// Map, filter, find, spread and restoperator 
const array = [1,2,3,4,5,6,7,8,9,10];

const result = array.map((elem, ind) => {
    const mul = elem * 2;
    const test = elem * 3;
    // return mul;
    // return test;
    return{
        mul,
        test,
    };
});
// console.log(result)
result.map((elem)=> {
   console.log('element', elem.mul)
   console.log('element', elem.test)
});


const person = [
    {
        name : "Test1",
        age : 31,
        role : "Tester",
        phone : 123456789 
    },
    {
        name : "Test2",
        age : 24,
        role : "Developer",
        phone : 123456789 
    },
    {
        name : "Test3",
        age : 36,
        role : "HR",
        phone : 123456789 
    },
    {
        name : "Test4",
        age : 30,
        role : "UI developer",
        phone : 123456789 
    },
]
// MAP METHOD
const data = document.getElementById("person");
data.innerHTML = person
.map((elem) =>{
    return`
    <div class="card-box">
    <h4> ${elem.name}</h4>
    <span>${elem.age}</span>
    <p>${elem.role}</p>
    <p>${elem.phone}</p>
    </div>
    `;
}).join("");

// FILTER
// const age = person.filter((elem)=> elem.age > 30);
// console.log('Age', age)

// FIND 
// const age = person.find((elem)=> elem.age > 30);
// console.log('Age', age)

// REDUCE 
// const array1 = [1,2,3,4,5,6,7]
// const results = array1.reduce((accu, curr)=>{
//     return accu + curr
// },0)
// console.log('Result', results)


// SPREAD OPERATORS 
const array2 = [1,2,3,4,5,6,7]
const array4 = [11,22,33,44,55,66,77]
console.log('Array', array2)

const copyarray = [...array2] //copy
copyarray.push(300)
console.log('Array', copyarray)

const mergearray = [...array2, ...array4] //merge
console.log('MergeArray', mergearray)

// OBJECT 
const object = {
    name : "HTML",
    address: "BORIVALI"
}
console.log('Spreadd', {...object})


const object2 = {
    name : "HTML",
    address: "BORIVALI"
}
const copyobject = {...object}
copyobject.name = "Java script"
console.log('CopyObject', copyobject)  //copy object

const object1 = {
    name : "HTML",
    address: "BORIVALI"
}
const object3 = {
    role : "Developer",
    State: "Maharashtra"
}

const mergeobject = {...object1, ...object3}
console.log('Merge', mergeobject);   //Merge Object


// REST OPERATOR 
// 1.Collect argument 
function restoperator(name, ...a){
    console.log("name", name);
    console.log("a", a);
}
restoperator("React", 2,3,4,5,6,7,8,9);

// Array destructuring 
const arrays = [1,2,3,4,5,6,7]
const [a,d, ...c]=array
console.log('a' ,c)

const onject5 = {
    name : "Sanket",
    role : "Developer",
    State: "Maharashtra",
    address: "BORIVALI"
}

const{role, ...details} = onject5
console.log('name', details);


