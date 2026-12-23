// Belajar Function
// return -> console.log (kebutuhan belajar)

// Cara Membuat Function:

// 1. standar function
function sum1 (x, y){
    console.log(x + y)
}

// 2. keyword new function
const sum2 = new Function('x', 'y', 'console.log(x + y)')

// 3. arrow function
const sum3 = (x, y) => {
    console.log(x + y)
}

sum1(1,1)
sum2(2,2)
sum3(3,3)