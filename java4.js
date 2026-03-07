let botao = document.querySelector('#somar')
let mensagem = document.querySelector('#mensagem')

botao.addEventListener('click', () => {

    let nota1 = Number(document.getElementById('nota1').value)
    let nota2 = Number(document.getElementById('nota2').value)
    let texto = ''
    let media = (nota1 + nota2)/ 2

    if(media <= 4.5){
        texto = media +'<br> voce foi reprovado'
    }
    else if(media <= 6.5){
        texto = media + '<br> voce esta de recuperação'
    }
    else if(media<= 10){
        texto = media + '<br> voce foi aprovado'
    }
    else{
        texto = 'invalido'
    }
 mensagem.innerHTML = "<p>" + texto + "</p>"
   
});