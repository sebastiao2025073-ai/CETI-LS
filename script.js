const dias=["Segunda","Terça","Quarta","Quinta","Sexta"]

const horarios=[
"07:00","08:00","09:15","10:15",
"11:15","13:00","14:00","15:15"
]

window.onload=function(){

let tabela=document.querySelector("#tabela tbody")

horarios.forEach(h=>{

let tr=document.createElement("tr")

tr.innerHTML=`<td>${h}</td>`

dias.forEach(d=>{

let chave=d+"-"+h
let ag=localStorage.getItem(chave)

let td=document.createElement("td")

if(ag){

td.innerHTML=`
<div>${ag}</div>
<button class="btn-excluir" onclick="remover('${chave}')">
Excluir
</button>`

}else{

td.innerHTML="-"

}

tr.appendChild(td)

})

tabela.appendChild(tr)

})

}

function agendar(){

let professor=document.getElementById("professor").value
let turma=document.getElementById("turma").value
let dia=document.getElementById("dia").value
let horario=document.getElementById("horario").value

if(!professor || !turma){

alert("Preencha professor e turma")

return

}

let chave=dia+"-"+horario

localStorage.setItem(chave,professor+" ("+turma+")")

location.reload()

}

function remover(chave){

if(confirm("Deseja excluir?")){

localStorage.removeItem(chave)

location.reload()

}

}

function gerarPDF(){

const { jsPDF } = window.jspdf

let doc=new jsPDF()

doc.text("Agenda Semanal Laboratório",14,15)

let dados=[]

horarios.forEach(h=>{

let linha=[h]

dias.forEach(d=>{

let chave=d+"-"+h

let ag=localStorage.getItem(chave)

linha.push(ag?ag:"-")

})

dados.push(linha)

})

doc.autoTable({

startY:25,

head:[["Horário","Seg","Ter","Qua","Qui","Sex"]],

body:dados

})

doc.save("agenda-laboratorio.pdf")

}