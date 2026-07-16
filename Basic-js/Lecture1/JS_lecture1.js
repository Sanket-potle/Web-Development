console.log("1");
setTimeout(() => {
    console.log("2");
}, 2000);
console.log("3");


var a = 20;
var a = 30; //redeclare
a = 40; //reassign

let b = 50;
b = 60;

const c = 80;

console.log('Value of a is:', a);
console.log('Value of b is:', b);
console.log('Value of c is:', c);

// let & cont are block Scope
function hello() {
    var a = 30;
    if (a) {
        var a = 40;
        let b = 50;
        const c = 60;
        console.log('Value', c);
    }
    console.log('Print Value of', c);
}
hello();