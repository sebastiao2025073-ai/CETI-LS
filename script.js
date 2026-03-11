/* ---------------------------
CONFIGURAÇÕES
--------------------------- */

const dias = ["Segunda","Terça","Quarta","Quinta","Sexta"]

const horarios = [
"07:00","08:00","09:15","10:15",
"11:15","13:00","14:00","15:15"
]

/* ---------------------------
RESET SEMANAL AUTOMÁTICO
--------------------------- */

function calcularSemana(){

let hoje = new Date()

let inicioAno = new Date(hoje.getFullYear(),0,1)

let diasPassados = Math.floor((hoje - inicioAno) / 86400000)

return Math.ceil((diasPassados + inicioAno.getDay() + 1) / 7)

}

let semanaAtual = calcularSemana()

let semanaSalva = localStorage.getItem("semana")

if(semanaSalva != semanaAtual){

localStorage.clear()

localStorage.setItem("semana", semanaAtual)

}

/* ---------------------------
CARREGAR TABELA
--------------------------- */

window.onload = function(){

let tabela = document.querySelector("#tabela tbody")

tabela.innerHTML=""

horarios.forEach(h=>{

let linha = document.createElement("tr")

linha.innerHTML = `<td>${h}</td>`

dias.forEach(d=>{

let chave = d+"-"+h

let agendamento = localStorage.getItem(chave)

let td = document.createElement("td")

if(agendamento){

td.innerHTML = `
<div><strong>${agendamento}</strong></div>
<button class="btn-excluir" onclick="remover('${chave}')">
Excluir
</button>
`

}else{

td.innerHTML = `<span style="color:#999;">Livre</span>`

}

linha.appendChild(td)

})

tabela.appendChild(linha)

})

}

/* ---------------------------
AGENDAR (COM BLOQUEIO)
--------------------------- */

function agendar(){

let professor = document.getElementById("professor").value.trim()
let turma = document.getElementById("turma").value.trim()
let dia = document.getElementById("dia").value
let horario = document.getElementById("horario").value

if(!professor || !turma){

alert("Preencha o professor e a turma.")

return

}

let chave = dia+"-"+horario

/* VERIFICAR SE JÁ ESTÁ OCUPADO */

if(localStorage.getItem(chave)){

alert("⚠ Este horário já está reservado!")

return

}

localStorage.setItem(chave, professor+" ("+turma+")")

location.reload()

}

/* ---------------------------
REMOVER AGENDAMENTO
--------------------------- */

function remover(chave){

if(confirm("Deseja excluir este agendamento?")){

localStorage.removeItem(chave)

location.reload()

}

}

/* ---------------------------
GERAR PDF ESTILIZADO
--------------------------- */

function gerarPDF(){

const { jsPDF } = window.jspdf

let doc = new jsPDF("landscape")

const verde = [27,94,32]
const verdeClaro = [232,245,233]

doc.setFillColor(...verde)
doc.rect(0,0,300,20,"F")

doc.setTextColor(255,255,255)
doc.setFont("helvetica","bold")
doc.setFontSize(18)

doc.text("Agenda Semanal do Laboratório",14,13)

doc.setFontSize(11)
doc.text("CETI Landri Sales",220,13)

let dados=[]

horarios.forEach(h=>{

let linha=[h]

dias.forEach(d=>{

let chave=d+"-"+h

let ag=localStorage.getItem(chave)

linha.push(ag?ag:"Livre")

})

dados.push(linha)

})

doc.autoTable({

startY:30,

head:[["Horário","Segunda","Terça","Quarta","Quinta","Sexta"]],

body:dados,

theme:"grid",

styles:{
halign:"center",
fontSize:10
},

headStyles:{
fillColor:verde,
textColor:[255,255,255]
},

alternateRowStyles:{
fillColor:verdeClaro
}

})

doc.save("agenda-laboratorio.pdf")

}