function todoList() {
    const task = document.getElementById("valueName").value;

    const li = document.createElement("li");
    li.textContent = task;

    const btn = document.createElement("button");
    btn.textContent = "remove";
    li.appendChild(btn);
    console.log("liiii", li);

    btn.onclick = function () {
        li.remove();
    };
    console.log("liiiii", li);
    document.getElementById("result").appendChild(li);
}

//   for (let i = 0; i <= 50; i++) {
//     console.log("result", i);
//   }
//   let i = 0;

//   while (i <= 50) {
//     console.log("iiii", i);
//     i++;
//   }

//   do {
//     console.log("doWhile", i);
//     i++;
//   } while (i <= 50);

let i = 20;

if (i === 20) {
    console.log("yes");
} else if (i === 30) {
    console.log("No");
} else {
    console.log("error");
}
