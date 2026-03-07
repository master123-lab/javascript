let bt = document.querySelector("#res")
let mensagem = document.querySelector("#mensagem")


bt.addEventListener("click", () =>{
    let n1 = Number(document.getElementById('n1').value)
    let n2 = Number(document.getElementById('n2').value)
    let operacao = document.getElementById("operacao").value
    let resultado

     if (operacao === "+") {
        resultado = n1 + n2
    } 
    else if (operacao === "-") {
        resultado = n1 - 2
    } 
    else if (operacao === "*") {
        resultado = n1 * n2
    } 
    else if (operacao === "/") {
        resultado = n1 / n2
    } 
    else if(operacao === "%"){
        resultado = n1 % n2
    }
    else if (operacao === "**"){
        resultado = n1 ** n2
    }

    mensagem.innerHTML = "<p>Resultado: " + resultado + "</p>"


})
