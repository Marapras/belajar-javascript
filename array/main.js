// Belajar Array

// Cara mengetahui data sebelum dan sesudah dari data yang dipilih :
// 🥝🥥🍇🍈🍉🍋🍌🍎🍒🍓

const arrayBuah = ['🥝', '🥥', '🍇','🍉', '🍈']
console.log(arrayBuah)

const semangka = arrayBuah.includes('🍉') // Apakah ada 🍉?

console.log(semangka)

if (semangka) {
    const posisiSemangka = arrayBuah.indexOf('🍉') // Posisi 🍉 ada di index ke berapa?

    const indexBefore = posisiSemangka - 1
    const indexAfter = posisiSemangka + 1

    const before = arrayBuah[indexBefore]
    const after = arrayBuah[indexAfter]

    console.log(`Buah sebelum 🍉 adalah ${before}`)
    console.log(`Buah setelah 🍉 adalah ${after}`)

    console.log(`Buah 🍉 itu ada dan terletak di index ke-${posisiSemangka}`)
} else {
    console.log('Buah 🍉 tidak ada')
}