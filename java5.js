// Seleciona o botao pelo id
let button = document.querySelector('#verificar')

// Gera um numero aleatÃ³rio entre 1 e 10
let numero_secreto = Math.floor(Math.random() * 10) + 1;

// Define o numero maximo de tentativas
let tentativas = 3;

// Seleciona a div onde as mensagens serao exibidas
let mensagem = document.querySelector('#mensagem')

// Adiciona um evento de clique ao botÃ£o
button.addEventListener('click', () => {

    // Variavel que vai armazenar o texto da resposta
    let texto = ''

    // Pega o valor digitado e converte para numero
    let numero = Number(document.getElementById('palpite').value)
        
    // Se o usuÃ¡rio acertar o numero secreto
    if (numero == numero_secreto){
        texto = 'Parabens vc acertou'
        button.remove() // Remove o botao da tela (fim do jogo)

    // Verifica se o campo esta¡ vazio ou nao tem nnmero valido
    } else if (numero == '' || isNaN(numero)){
        texto = 'coloquer um numero valido'

    // Se o numero for maior que o secreto
    } else if (numero > numero_secreto){
        texto = 'Muito alto '
        tentativas-- // Diminui uma tentativa

    // Caso contrario, o numero pode ser menor
    } else {
        texto = 'Muito baixo '
        tentativas-- // Diminui uma tentativa
    }

    // Se as tentativas acabarem
    if (tentativas == 0) {
        texto = 'Voce não tem mais tentativas'
        button.remove() // Remove o botao (fim do jogo)
    }
   
    // Se tentativas for 0, mostra o numero secreto
    // Caso contrario, mostra quantas tentativas restam
    tentativas == 0 
        ? texto = 'Suas tentativas acabaram. O numero era ' + numero_secreto
        : texto = texto + 'voce tem ' + tentativas + ' tentativas restantes'

    // Exibe a mensagem na tela
    mensagem.innerHTML = "<p>" + texto + '</p>'
    
});