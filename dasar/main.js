let nama = "Madya Prasetyo" // string
let usia = 21 // integer
let tinggiBadan = 178.5 // float, double
let beratBadan
let pacar = 1

beratBadan = 80

if (pacar == null){
    pacar = "tidak punya"
} else{
    pacar = "sudah punya"
}

let saldoAwal = 50000
let saldoTambahan = 80000
const hutang = 30000
const saldoAkhir = saldoAwal + saldoTambahan - hutang

const x = 9
const y = 3
const z = x * y

alert (
    `nama saya ${nama}, usia saya ${usia}, tinggi badan saya ${tinggiBadan} cm, berat badan saya ${beratBadan} kg, dan saya ${pacar} pacar` 
)

alert(
    `saya memiliki saldo awal sebesar Rp. ${saldoAwal} dan saldo tambahan sebesar Rp. ${saldoTambahan} tetapi saya memiliki hutang sebesar Rp. ${hutang}, maka saldo akhir saya adalah ${saldoAkhir}`
)

alert(
    `hasil dari ${x} * ${y} adalah ${z}`
)