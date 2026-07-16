// function onmouseoverFun(){
//  console.log('onmouseoverFun')
// }

// function greetingCard(name){

// const result = document.getElementById('result')
// // textContent vs innerHTML
// result.innerHTML = name
// }

// 1. collect extra values into an array
function restOperatorr(...name) {
    console.log('name ', name)
}
restOperatorr("html", "css", "javascript")

// 2. colle
function restOperatorrr(name, ...item) {
    console.log('rrrrr', name)
    console.log('item', item)
}
restOperatorrr("html", "css", "javascript")