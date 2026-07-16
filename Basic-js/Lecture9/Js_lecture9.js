const carousel = document.querySelector('.carousel');
// console .log('carousel', carousel)
const images = document.querySelectorAll('.carousel img')
// console.log('img', images)
index = 0;

function updateSLide(value) {
    // console.log('Value', value)
    carousel.style.transform = `translateX(-${index * 100}%)`
}

document.getElementById('next').addEventListener('click', () => {
    console.log(next)
    if (index < images.length - 1) {
        index++
        updateSLide()
    }
})

document.getElementById('prev').addEventListener('click', () => {
    console.log('Previous', prev)
    if (index > 0) {
        index--
        updateSLide()
    }
})

const string = `Lorem ipsum, dolor sit amet consectetur 
adipisicing elit. Fugiat, doloremque!`
console.log('Text', string)


let div = document.getElementById('scroll');
window.onscroll = function () {
    if (window.scrollY > 200) {
        div.style.backgroundColor = 'red'
    } else {
        div.style.backgroundColor = 'yellow'
    }
}