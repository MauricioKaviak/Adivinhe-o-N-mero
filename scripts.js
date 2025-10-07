let randomNumber = Math.floor(Math.random() *100) + 1
let tentativas = 0





function chutar(){
    const palpite = document.getElementById("palpite").value
    const tentativaLabel = document.getElementById("tentativas")
    const resultado = document.getElementById("resultado")
    tentativaLabel.textContent = tentativas + 1
    if (palpite == randomNumber) {
        resultado.textContent = "Você acertou!"
        resultado.textContent = "Iniciando novo jogo!"
        tentativas = 0
        randomNumber = Math.floor(Math.random() *100) + 1
        return
    } else {
        tentativas++
        console.log("Tentativas: ", tentativas)
        if (tentativas === 10) {
            resultado.textContent = "Você errou! O número secreto era: " + randomNumber
            tentativas = 0
            randomNumber = Math.floor(Math.random() *100) + 1
            return 
        }
        if (palpite > randomNumber){
            resultado.textContent = "O número secreto é Menor"
        } else if (palpite < randomNumber) {
            resultado.textContent = "O número secreto é Maior"
        }
    }
}