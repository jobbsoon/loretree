/*
do{
    alert("semaforo")
    alert("1 - verde: \n 2 - amarelo:\n 3 - vermelho \n 4 - sair")

    let corror = parseInt(prompt("digite o numero: "))

    switch(corror){

        case 1:
            alert("verde: siga em frente")
            break

        case 2:
            alert("amarelo: atenção")
            break
        
        case 3:
            alert("vermelho: pare imediatamente")
            break

        case 4:
            alert("saindo")
            break

        default:
            alert("cor invalide")
            break

    }
}while(corror !== 4)
*/
/*
let pratos = 0

do{
    alert("semaforo")
    alert("1 - sandwith: \n 2 - macarão:\n 3 - salada ceaser \n 4 - sair")

    pratos = parseInt(prompt("digite o numero: "))

    switch(pratos){

        case 1:
            alert("sandwith: costo = 35")
            break

        case 2:
            alert("macarão: costo = 45")
            break
        
        case 3:
            alert("salada ceaser: costo = 55")
            break

        case 4:
            alert("saindo")
            break

        default:
            alert("prato invalido")
            break

    }
}while(pratos !== 4)
*/

let saldototal = 250
let banco = 0 
let depositar = 0
let sacar = 0

do{
    alert("banco:")
    alert("opção 1: ver saldo \n opção 2: depositar \n opção 3: sacar \n opeção 4: sair ")

    banco = parseFloat(prompt("digite o numero que deseja: "))

        switch (banco) {
            case 1:
                alert(`seu saldo total é ${saldototal}`)
                break

            case 2:
                depositar = parseFloat(prompt("digite a quantide que deseja depositar: "))
                alert(`deposito total foi de${depositar}`)
                saldototal += depositar
                if (depositar >= 0){
                    alert("você não pode fazer isso")
                }
                break

            case 3:
                sacar = parseFloat(prompt(`digite a quantidade que deseja sacar: `))
                alert(`O total de dinheiro sacado foi ${sacar}`)
                sacar -= saldototal
                if(saldototal >= sacar){
                    alert("dinheiro insuficiente")
                }
                break
                
            case 4:
                alert(`saindo do banco`)
                
            default:
                alert(`numero não registrado`)
                break;
        }



}while(banco !== 4)