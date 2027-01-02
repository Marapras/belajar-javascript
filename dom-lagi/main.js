//  Memanipulasi Event

const tombol = document.querySelector(".tombolTambah");
const input = document.querySelector(".inputTugas");
const daftar = document.querySelector("#daftarTugas");

tombol.addEventListener("click", function() {
    if (input.value.trim() === "") return;

    const liBaru = document.createElement("li");
    liBaru.textContent = input.value;

    // klik item untuk menandai selesai
    liBaru.addEventListener("click", function () {
        liBaru.classList.toggle("selesai");
    });

    daftar.appendChild(liBaru);
    input.value = ""; // reset input
}); 