
let botao = document.querySelector("#bt-cada")

botao.addEventListener('click', () =>{
    let nome = document.getElementById('nome').value;
    let quantidade = document.getElementById('quantidade').value;
    let valor = document.getElementById('valor').value;

    if(nome === '' || quantidade === '' || valor === ''){
        document.getElementById('erro').innerHTML = 'Preencha todos os campos!';
    }else{
    document.getElementById('erro').innerHTML = '';
    document.getElementById('lista').innerHTML += '<li>' + nome + ' | x ' + quantidade + ' | R$ ' + valor + '</li>';
    document.getElementById('nome').value = '';
    document.getElementById('quantidade').value = '';
    document.getElementById('valor').value = '';
    }
})
