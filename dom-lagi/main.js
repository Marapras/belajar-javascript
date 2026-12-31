//  Memanipulasi Atribut

const link = document.querySelector("a");

// 1. getAttribute = untuk membaca atribut (mengembalikan nilai atribut, kalo gak ada : null)
console.log(link.getAttribute("href"));
console.log(link.getAttribute("target"));

// 2. setAttribute = untuk mengubah/menambahkan attribut
link.setAttribute("href", "https://google.com");
link.setAttribute("target", "_blank");
link.setAttribute("rel", "noopener");

// 3. removeAttribute = untuk menghapus atribut
link.removeAttribute("target");
link.removeAttribute("rel");

// 4. hasAttribute = untuk mengecek ada/tidaknya atribut (true/false    )
console.log(link.hasAttribute("href"))
console.log(link.hasAttribute("target"))