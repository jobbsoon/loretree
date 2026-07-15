
let urgente = parseInt(prompt("e pedir entrega de urgência(sim/não)")).toLocaleLowerCase();

artesnormal = 30


if (urgente ==="não" ){
    alert("valor total:"+artesnormal)
}
else if(urgente === "sim"){
    alert("valor total"+artesnormal + 15)
}
else{
    alert("professor lindo")
}