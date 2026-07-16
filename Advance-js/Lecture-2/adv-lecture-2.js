// async, await, Finally, Json, Api's, try, catch

async function getData() {
    try {
        const response = await fetch(`https://dummyjson.com/products`);
        const data = await response.json()
        const product = data.products;
        console.log("products", product)
        // console.log('Response', data)
        document.getElementById('card').innerHTML = product.map(
            (data) => `
             <h5>${data.title}</h5>
             <p>${data.price}</p>
            `
        ).join("")
    } catch (error) {
        console.log("Error", error)
    }
    finally {
        console.log('Finally')
    }

}
getData()

function tokenfunction() {
    const token = localStorage.getItem('token')
    document.getElementById('login').innerHTML = token ? "Logout" : "Login";
    const main = document.getElementById('dnone');
    if (token) {
        main.style.display = "none";
    } else {
        main.style.display = "block";
    }
}

function logoutfunction() {
    localStorage.clear()
    tokenfunction()
}

window.onload = function () {
    tokenfunction()
}

async function loginapi() {
    try {
        const username = document.getElementById('username').value
        const password = document.getElementById('password').value
        // console.log('UserName', username)
        const response = await fetch("https://dummyjson.com/auth/login", {
            method: "POST",
            headers: { "content-Type": "application/json" },
            body: JSON.stringify({
                username: username,
                password: password,
            }),
        });
        const data = await response.json()
        localStorage.setItem("token", data.accessToken)
        tokenfunction()
    }
    catch (error) {
        console.log("Error", error);
    }
}

const person = [1, 2, 3, 4, [11, 22, 33, [44, 55, 77], 88], 5];
console.log(person[4][3][1]);