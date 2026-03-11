function getSemana(){
let hoje=new Date();
let inicio=new Date(hoje.getFullYear(),0,1);
let dias=Math.floor((hoje-inicio)/(24*60*60*1000));
return Math.ceil((dias+inicio.getDay()+1)/7);
}

let semanaAtual=getSemana();
let semanaSalva=localStorage.getItem("semana");

if(semanaSalva!=semanaAtual){
localStorage.clear();
localStorage.setItem("semana",semanaAtual);
}

const dias=["Segunda","Terça","Quarta","Quinta","Sexta"];
const horarios=["07:00","08:00","09:15","10:15","11:15","13:00","14:00","15:15"];

window.onload=function(){

let tabela=document.getElementById("tabela");
let tbody=tabela.querySelector("tbody");

horarios.forEach(h=>{

let linha=document.createElement("tr");
linha.innerHTML=`<td>${h}</td>`;

dias.forEach(d=>{

let chave=d+"-"+h;
let ag=localStorage.getItem(chave);
let td=document.createElement("td");

if(ag){
td.innerHTML=`<div class="agendamento">${ag}</div>
<button class="btn-excluir" onclick="remover('${chave}')">Excluir</button>`;
}else{
td.innerHTML=`-`;
}

linha.appendChild(td);

});

tbody.appendChild(linha);

});

}

function agendar(){

let professor=document.getElementById("professor").value;
let turma=document.getElementById("turma").value;
let dia=document.getElementById("dia").value;
let horario=document.getElementById("horario").value;

if(!professor || !turma){
alert("Preencha professor e turma");
return;
}

let chave=dia+"-"+horario;

localStorage.setItem(chave,professor+" ("+turma+")");

location.reload();
}

function remover(chave){

if(confirm("Excluir agendamento?")){

localStorage.removeItem(chave);

location.reload();

}

}

function gerarPDF(){

const { jsPDF } = window.jspdf;

let doc=new jsPDF();

doc.text("Agenda Semanal do Laboratório",14,15);

let tabelaData=[];

horarios.forEach(h=>{

let linha=[h];

dias.forEach(d=>{

let chave=d+"-"+h;
let ag=localStorage.getItem(chave);

linha.push(ag?ag:"-");

});

tabelaData.push(linha);

});

doc.autoTable({
startY:30,
head:[["Horário","Segunda","Terça","Quarta","Quinta","Sex"]],
body:tabelaData
});

doc.save("agenda-laboratorio.pdf");

}