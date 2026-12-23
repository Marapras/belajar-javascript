// Belajar Function

// Tugas:

// 1.
const luasLingkaran = (r) => {
    return 3.14 * r * r
}

const luasSegitiga = (a, t) => {
    return 0.5 * a * t
}

const luasPersegiPanjang = (p, l) => {
    return p * l
}

const luasJajargenjang = (a, t) => {
    return a * t
}

console.log(luasLingkaran(10))
console.log(luasSegitiga(5,10))
console.log(luasPersegiPanjang(3,5))
console.log(luasPersegiPanjang(4,2))


// 2.
const namaKaryawan = prompt('Nama Karyawan :')
const gajiPerHari = Number(prompt('Gaji Per-hari :'))
const jumlahHariMasuk = Number(prompt('Jumlah Hari Masuk :'))

const gajiPerBulan = (gajiPerHari, jumlahHariMasuk) => {
    return gajiPerHari * jumlahHariMasuk
}

alert(`Gaji ${namaKaryawan} per-bulan adalah Rp. ${gajiPerBulan(gajiPerHari,jumlahHariMasuk)}`)