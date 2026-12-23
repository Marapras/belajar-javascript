// Belajar Array

// .map .sort .filter:

const datas = [
    {
        name : 'Madya Prasetyo',
        stack : 'javascript',
        age : '21'
    },
    {
        name : 'Budi Hendrawan',
        stack : 'php',
        age : '18'
    },
    {
        name : 'Ujang Surijang',
        stack : 'python',
        age : '25'
    },
    {
        name : 'Andini Putri',
        stack : 'c++',
        age : '30'
    }
]

// nampilin namanya doang. kalo sama stacknya, tambahin values.stack. kalo mau nampilin semua, values aja gak usah pake name

datas.map((values,index) => {
    console.log(values.name)
})

console.log('')

// sorting by umur

datas
    .sort((a, b) => a.age - b.age)
    .map((values) => console.log(values.name, values.age))

console.log('')

// filter by umur

datas
    .filter((x) => x.age >= 21)
    .map((values) => console.log(values))