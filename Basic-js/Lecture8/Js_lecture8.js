async function Getdata() {
    try{
        const response = await fetch("https://dummyjson.com/products")
        const data = await response.json();
        const product = data.products;
        console.log('products', product)
        document.getElementById('card').innerHTML = product.map(
            (elem) => `
            <div class="border"> ${elem.description}</div>
            <div> ${elem.title}</div>
            `,
        ).join('');
        
    }
    catch(error){
console.log('error', error)
    }
}

// Getdata();

let array = ["A", "B", "C", "D", "E", "F",""]
const res = array.join("")
console.log(array)
console.log(typeof array)
