// Belajar Array

// Cara mengetahui ada/tidaknya data & posisinya :
// 🥝🥥🍇🍈🍉🍋🍌🍎🍒🍓

const arrayBuah = ['🥝', '🥥', '🍇', '🍈', '🍉']
console.log(arrayBuah)

const semangka = arrayBuah.includes('🍉') // Apakah ada 🍉?
const pisang = arrayBuah.includes('🍌') // Apakah ada 🍌?

console.log(semangka)
console.log(pisang)

const posisiSemangka = arrayBuah.indexOf('🍉') // Posisi 🍉 ada di index ke berapa?
const posisiPisang = arrayBuah.indexOf('🍌') // Posisi 🍌 ada di index ke berapa?

if (semangka) {
    console.log(`Buah semangka itu ada dan terletak di index ke-${posisiSemangka}`)
} else {
    console.log('Buah semangka tidak ada')
}

if (pisang) {
    console.log(`Buah pisang itu ada dan terletak di index ke-${posisiPisang}`)
} else {
    console.log('Buah pisang tidak ada')
}