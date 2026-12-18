const btn1 = document.getElementById('btn1')
const btn2 = document.getElementsByClassName('btn2')
const btn3 = document.querySelector('.btn3')

btn1.style.padding = '8px'
btn1.style.fontSize = '24px'
btn1.style.backgroundColor = 'tomato'

// bedanya getElementBy... dengan querySelector : kalo getElementBy hanya bisa memanggil data sesuai element yang dipanggil, kalo query selector bisa memanggil elemen mana saja tinggal disesuaikan (kalo manggil class pake titik (.contoh), kalo manggil id pake pager (#contoh)).