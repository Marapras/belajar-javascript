//  Memanipulasi Konten Elemen

const judul = document.querySelector("#judul");

// 1. textContent
judul.textContent = "Masih Belajar Javascript"; 

// 2. innerHTML
judul.innerHTML = "<em>Masih</em> <mark>Javascript</mark>";

// textContent hanya bisa mengubah teks murni, sedangkan innerHTML bisa mengubah HTML di dalam elemen yang dipilih