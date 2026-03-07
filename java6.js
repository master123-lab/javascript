let botao = document.querySelector("#validar")
let resultado = document.querySelector("#resultado")

botao.addEventListener("click", () => {

let cpf = document.querySelector("#cpf").value

// remover pontos e traços
cpf = cpf.replace(/\D/g,"")

if(cpf.length != 11){
resultado.innerHTML = "CPF inválido"
return
}

// impedir CPF com todos números iguais
if(/^(.)\1+$/.test(cpf)){
resultado.innerHTML = "CPF inválido"
return
}

// cálculo do primeiro dígito
let soma = 0
for(let i=0;i<9;i++){
soma += cpf[i] * (10-i)
}

let dig1 = (soma * 10) % 11
if(dig1 == 10) dig1 = 0

// cálculo do segundo dígito
soma = 0
for(let i=0;i<10;i++){
soma += cpf[i] * (11-i)
}

let dig2 = (soma * 10) % 11
if(dig2 == 10) dig2 = 0

// validação final
if(dig1 == cpf[9] && dig2 == cpf[10]){
resultado.innerHTML = "CPF válido ✅"
}else{
resultado.innerHTML = "CPF inválido ❌"
}

})