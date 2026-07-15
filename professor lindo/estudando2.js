let protocolo = prompt("protolo de ligação (ssh/telnet)").toLocaleLowerCase();

if (protocolo === "shh"){
    alert("ligação segura estabelecida com sucesso")
}
else if (protocolo === "telnet"){
    alert("erro de segurança: ligação não encriptada.pro favor, utilize ssh")
}
else{
    alert("protocolo desconhecido")
}


