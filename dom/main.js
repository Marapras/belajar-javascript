const body = document.body

const btn1 = document.getElementById('btn1')
const btn2 = document.getElementsByClassName('btn2')
const btn3 = document.querySelector('.btn3')

const defaultText = 'Klik Saya 1'
btn1.textContent = defaultText

btn1.style.padding = '8px'
btn1.style.fontSize = '24px'
btn1.style.backgroundColor = 'tomato'

function gantiWarna(){
    btn1.style.backgroundColor = 'aqua'
}

function gantiText(){
    btn1.textContent = 'ea ea ea'
}

function textOri(){
    btn1.textContent = defaultText
}

// Tugas

const newText = document.createElement('p')
    newText.textContent = ('Madya Prasetyo')

function mouseOver(){
    body.append (newText)

    newText.style.color = 'black'
}

function mouseOut(){
    newText.style.color = 'red'
}