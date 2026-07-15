let Number1 = parseInt(prompt("digite a nota do aluno"))
let Number2 = prompt("o aluno entregou o projeto final (Sim ou Não)")

if (Number1 >= 7  && Number2 === "sim"){
    alert("Certificado Aprovado")
}
else if(Number1 <=6 && Number2 === "não" || Number2 === "sim" ){
    alert("Certificado Retido")
}
else{
    alert("Certificado Retido")
}