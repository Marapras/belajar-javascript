document.title = "Madya Prasetyo"
const body = document.body

const h1 = document.createElement('h1')
h1.textContent = '<marquee>ANJAY INI H1 COY</marquee>'

const namaSaya = document.createElement('p')
namaSaya.innerHTML = '<marquee>Madya Prasetyo</marquee>'

const namaKamu = document.createElement('b')
namaKamu.innerText = '<marquee>Rahmat Hidayat</marquee>'

body.append(h1)
body.append(namaSaya)
body.append(namaKamu)

// perbedaan textContent, innerHTML, innerText : innerText & textContent hanya menerima sebuah isi content yang berupa text, sedangkan innerHTML itu bisa menambahkan tag html dalam string tersebut