let numeros = []

// gerar 10 números aleatórios
for(let i = 0; i < 10; i++){
    numeros.push(Math.floor(Math.random()*100)+1)
}

// copiar arrays para ordenar
let crescente = [...numeros]
let decrescente = [...numeros]

// ordenação crescente (bubble sort)
for(let i = 0; i < crescente.length; i++){
    for(let j = 0; j < crescente.length-1; j++){
        if(crescente[j] > crescente[j+1]){
            let temp = crescente[j]
            crescente[j] = crescente[j+1]
            crescente[j+1] = temp
        }
    }
}

// ordenação decrescente
for(let i = 0; i < decrescente.length; i++){
    for(let j = 0; j < decrescente.length-1; j++){
        if(decrescente[j] < decrescente[j+1]){
            let temp = decrescente[j]
            decrescente[j] = decrescente[j+1]
            decrescente[j+1] = temp
        }
    }
}

// pares, impares e primos
let pares = []
let impares = []
let primos = []

for(let n of numeros){

    if(n % 2 == 0){
        pares.push(n)
    }else{
        impares.push(n)
    }

    let primo = true

    if(n < 2){
        primo = false
    }else{
        for(let i = 2; i < n; i++){
            if(n % i == 0){
                primo = false
                break
            }
        }
    }

    if(primo){
        primos.push(n)
    }

}

document.getElementById("resultado").innerHTML =
"Array original: " + numeros + "<br><br>" +
"Ordem crescente: " + crescente + "<br><br>" +
"Ordem decrescente: " + decrescente + "<br><br>" +
"Números pares: " + pares + "<br><br>" +
"Números ímpares: " + impares + "<br><br>" +
"Números primos: " + primos
