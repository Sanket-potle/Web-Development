
// for in loop
// for of loop

//   const developer = {
//     name: "abc",
//     role: "Full Stack Developer",
//     phone: 123456789,
//     gender: "Male",
//     address: "Borivali",
//   };

// console.log('rreuslt', developer.name)
//   for (let key in developer) {
//     console.log("kettttt", developer[key]);
//   }

//   const array = [1, 2, 3, 4, 5, 6, 7, 8];

//   for (let value of array) {
//     console.log("value", value);
//   }

//  Hoisting in javascript
//   hoistingFun();

//   function hoistingFun() {
//     let a = 12;
//     let b = 30;

//     console.log("result", a + b);
//   }

//   console.log("abccccc", abc);
//   var abc = 1234567890;

//   closure in javascript

//    function closureFun(){
//     let a =30;
//     console.log('aaaaaaa')
//     return function innerFun(){
//         let b = 20;
//         console.log("heloooooo",a + b)
//     }
//    }
//   const result = closureFun()
//   result()

//   console.log('result', result)

// FAQ

// const card = document.querySelectorAll(".card");

// card.forEach((element) => {
//     console.log("element", element);
//     const question = element.querySelector(".question");
//     const answer = element.querySelector(".answer");

//     question.addEventListener("click", () => {
//         if (answer.style.display === "none") {
//             answer.style.display = "block";
//             console.log('a')
//         } else if (answer.style.display === "block") {
//             answer.style.display = "none";
//             console.log('b')
//         } else {
//             answer.style.display = "block";
//             console.log('c')
//         }
//     });
// });

// getComputedStyle(answer).style === 'none'