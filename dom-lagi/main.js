// Menangkap Element

// getElementById()
const judul = document.getElementById("judul");
console.log(judul);

// getElementsByClassName()
const subjudul = document.getElementsByClassName("subjudul");
console.log(subjudul[0]);

// getElementsByTagName()
const semuaP = document.getElementsByTagName("p");
console.log(semuaP);


// querySelector() <--- RECOMENDED
const judul2 = document.querySelector("#judul2");
console.log(judul2);

const subjudul2 = document.querySelector(".subjudul2");
console.log(subjudul2);

const pAktif = document.querySelector("div.paragraph > p.aktif");
console.log(pAktif);

// querySelectorAll() <--- RECOMENDED
const paragraph = document.querySelectorAll("div.paragraph > p");
console.log(paragraph)