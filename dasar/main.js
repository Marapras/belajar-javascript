let nama = "Madya Prasetyo" // string
let usia = 21 // integer
let tinggiBadan = 178.5 // float, double
let beratBadan
let pacar = 1

beratBadan = 80

// if (pacar == null){
//     pacar = "tidak punya"
// } else{
//     pacar = "sudah punya"
// }

switch (pacar){
case 1:
    pacar = "punya 1"
    break
case 2 :
    pacar = "punya 2"
    break
default:
    pacar = "belum punya"
    break
}

alert (
    `nama saya ${nama}, usia saya ${usia}, tinggi badan saya ${tinggiBadan} cm, berat badan saya ${beratBadan} kg, dan saya ${pacar} pacar` 
)