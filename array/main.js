// Belajar Array

// Cara copy array:

// 🥝🥥🍇🍈🍉🍋🍌🍎🍒🍓

const arrayBuah = ['🥝', '🥥', '🍇','🍉', '🍈']

const newArrayBuah1 = [...arrayBuah] // Cara 1
const newArrayBuah2 = arrayBuah.slice() // Cara 2
const newArrayBuah3 = Array.from(arrayBuah) // Cara 3
const newArrayBuah4 = JSON.parse(JSON.stringify(arrayBuah)) // Cara 3

newArrayBuah1[0] = '❌'
newArrayBuah2[0] = '❌'
newArrayBuah3[0] = '❌'
newArrayBuah4[0] = '❌'

console.log(arrayBuah)

console.log(newArrayBuah1)
console.log(newArrayBuah2)
console.log(newArrayBuah3)
console.log(newArrayBuah4)
 