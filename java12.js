let usuarios = []

let btnAdd = document.querySelector("#add")
let btnAlterar = document.querySelector("#alterar")
let btnExcluir = document.querySelector("#excluir")
let btnBuscar = document.querySelector("#buscar")

let lista = document.querySelector("#lista")

// incluir usuário
btnAdd.addEventListener("click", () => {

let cpf = document.querySelector("#cpf").value
let nome = document.querySelector("#nome").value
let nasc = document.querySelector("#nascimento").value
let email = document.querySelector("#email").value

usuarios.push({
cpf: cpf,
nome: nome,
nascimento: nasc,
email: email
})

mostrar()

})

// alterar usuário
btnAlterar.addEventListener("click", () => {

let cpf = document.querySelector("#cpf").value

for(let i=0;i<usuarios.length;i++){

if(usuarios[i].cpf == cpf){

usuarios[i].nome = document.querySelector("#nome").value
usuarios[i].nascimento = document.querySelector("#nascimento").value
usuarios[i].email = document.querySelector("#email").value

}

}

mostrar()

})

// excluir usuário
btnExcluir.addEventListener("click", () => {

let cpf = document.querySelector("#cpf").value

for(let i=0;i<usuarios.length;i++){

if(usuarios[i].cpf == cpf){
usuarios.splice(i,1)
}

}

mostrar()

})

// pesquisar usuário
btnBuscar.addEventListener("click", () => {

let nomeBusca = document.querySelector("#pesquisa").value
let resultado = ""

for(let u of usuarios){

if(u.nome.toLowerCase().includes(nomeBusca.toLowerCase())){

resultado +=
"CPF: "+u.cpf+"<br>"+
"Nome: "+u.nome+"<br>"+
"Nascimento: "+u.nascimento+"<br>"+
"Email: "+u.email+"<br><br>"

}

}

lista.innerHTML = resultado

})

// listar usuários
let mostrar = () => {

let texto = ""

for(let u of usuarios){

texto +=
"CPF: "+u.cpf+"<br>"+
"Nome: "+u.nome+"<br>"+
"Nascimento: "+u.nascimento+"<br>"+
"Email: "+u.email+"<br><br>"

}

lista.innerHTML = texto

}
