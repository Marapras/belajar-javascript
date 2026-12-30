// Perbedaan querySelector dengan querySelectorAll

const satu = document.querySelector(".items");
console.log(satu); // cuma yang PERTAMA
console.log(satu.textContent); // "Satu"

const semua = document.querySelectorAll(".items");
console.log(semua);        // NodeList(3) [li, li, li]
console.log(semua.length); // 3
console.log(semua[0]);     // <li class="item">Satu</li>
console.log(semua[2]);     // <li class="item">Tiga</li>

semua.forEach(el => console.log(el.textContent));
// Satu
// Dua
// Tiga


// Kesimpulan : 
// querySelector → "kasih gw satu elemen pertama yang cocok" → return Element atau null
// querySelectorAll → "kasih gw semua elemen yang cocok" → return NodeList (bisa di-forEach, punya .length)