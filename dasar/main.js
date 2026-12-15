// latihan
// 1. 
let saldoAwal = Number(prompt ("masukkan saldo awal anda :"))
let saldoTambahan = Number(prompt ("masukkan saldo tambahan anda :"))
let hutang = Number(prompt ("masukkan hutang tambahan anda :"))
let saldoAkhir = saldoAwal + saldoTambahan - hutang
alert (`saldo akhir anda sebesar Rp. ${saldoAkhir}`)

// 2.
let hari = new Date().getDay()
switch (hari){
    case 1: hari = "senin"
    break
    case 2: hari = "selasa"
    break
    case 3: hari = "rabu"
    break
    case 4: hari = "kamis"
    break
    case 5: hari = "jumat"
    break
    case 6: hari = "sabtu"
    break
    case 7: hari = "minggu"
    break
    default : console.log("coba lagi")
}
console.log(hari)
