let lista = []

let add = document.querySelector("#adicionar")
let rem = document.querySelector("#rem")
let btnNome = document.querySelector("#btnNome")
let btnPos = document.querySelector("#btnPos")

let divLista = document.querySelector("#lista")
let resultado = document.querySelector("#resultado")

add.addEventListener("click", () => {

    let item = document.querySelector("#item").value

    if(item != ""){
        lista.push(item)
        divLista.innerHTML = lista.join("<br>")
    }

})

rem.addEventListener("click", () => {

    let item = document.querySelector("#item").value
    let pos = lista.indexOf(item)

    if(pos != -1){
        lista.splice(pos,1)
        divLista.innerHTML = lista.join("<br>")
    }

})

btnNome.addEventListener("click", () => {

    let nome = document.querySelector("#buscarNome").value
    let pos = lista.indexOf(nome)

    if(pos != -1){
        resultado.innerHTML = "Item encontrado na posição: " + pos
    }else{
        resultado.innerHTML = "Item não encontrado"
    }

})

btnPos.addEventListener("click", () => {

    let pos = document.querySelector("#buscarPos").value

    if(lista[pos] != undefined){
        resultado.innerHTML = "Item: " + lista[pos]
    }else{
        resultado.innerHTML = "Posição inválida"
    }

})

