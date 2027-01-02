//  Memanipulasi Style CSS

// 1. in line CSS
const judul = document.querySelector("#judul");

judul.style.color = "red";
judul.style.backgroundColor = "#f0f0f0";
judul.style.fontSize = "24px";

// 2.classList CSS
const tombol = document.getElementById("toggleTema");

tombol.addEventListener("click", function () {
  document.body.classList.toggle("gelap");
});