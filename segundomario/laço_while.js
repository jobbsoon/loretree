let valortotal = 0

let valorpeças = parseInt(prompt("digitar os valores das peças automotivas (digit 0 para parar)"))

while(valorpeças !== 0){
    let valorpeças = parseInt(prompt("digitar os valores das peças automotivas (digit 0 para parar)"))
    valortotal =+ valorpeças
}
if (valorpeças === 0 ){
    alert("tudo certo")
}else{
    alert("algo errado")
}