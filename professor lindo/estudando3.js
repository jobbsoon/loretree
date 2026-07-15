let senha = parseInt(prompt("digite o codigo para entra: "))

if (senha === 201){
    alert("Cartão criado com sucesso no quadro")
}
else if( senha === 400){
    alert("Erro: Dados do cartão inválidos")
}
else if (senha === 401){
    alert("Erro: Falha na autenticação da API")
}
else{
    alert("professor lindo")
}
