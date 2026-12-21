// Belajar Array

// Cara mengetahui data awal dan akhir dari array:
// 🥝🥥🍇🍈🍉🍋🍌🍎🍒🍓

const arrayBuah = ['🥝', '🥥', '🍇','🍉', '🍈']
console.log(arrayBuah)

const semangka = arrayBuah.includes('🍉')

console.log(semangka)

if (semangka) {
    const posisiSemangka = arrayBuah.indexOf('🍉')

    const indexBefore = posisiSemangka - 1
    const indexAfter = posisiSemangka + 1

    const before = arrayBuah[indexBefore]
    const after = arrayBuah[indexAfter]

    console.log(`Buah sebelum 🍉 adalah ${before}`)
    console.log(`Buah setelah 🍉 adalah ${after}`)

    const buahAwal = arrayBuah.shift() // sama aja kayak arrayBuah[0]
    const buahAkhir = arrayBuah.pop() // sama aja kayak arrayBuah[arrayBuah.length - 1]

    console.log(`Buah Awal adalah ${buahAwal}`)
    console.log(`Buah Akhir adalah ${buahAkhir}`)

    console.log(`Buah 🍉 itu ada dan terletak di index ke-${posisiSemangka}`)
    
} else {

    console.log('Buah 🍉 tidak ada')
}