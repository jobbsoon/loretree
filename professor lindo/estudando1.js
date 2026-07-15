let temperatura = parseInt(prompt("digite a temperatura da sua (cpu) em graus celsius: "))

if (temperatura >= 91){
    alert("alerta de thermal throttling:reduzindo desempenho para evitar danos: ")
}
else if (temperatura >=75 && temperatura <= 90 ){
    alert("aviso:temperatura alta:ativando ventoinhas no maximo :")
}
else if (temperatura < 75  ){
    alert("temperatura normal: ")
}else{
    alert("cpu estavel: ")
}
    