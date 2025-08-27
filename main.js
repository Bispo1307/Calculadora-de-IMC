const prompt = require("prompt-sync")();

while (true) {
    let entrada = prompt("Digite IMC para continuar (ou 'sair' para encerrar): ");

    if (entrada.toLowerCase() === "sair") {
        console.log("Programa encerrado. Até mais!");
        break;
    }

    const altura = Number(prompt("Digite sua altura em metros... "))
    const peso = Number(prompt("Digite seu peso em kg... "))

    if (isNaN(altura) && isNaN(peso)) {
        console.log("[ERRO] Digite valores válidos!");
    }   else {

        const imc = peso / (altura * altura)

        if (imc <= 18.5) {
            console.log(`${imc.toFixed(2)} de IMC. Você está abixo do peso.`)
        }   else if (imc >= 18.5 && imc <= 24.9) {
            console.log(`${imc.toFixed(2)} de IMC. Você está com o peso normal.`)
        }   else if (imc >= 25 && imc <= 29.9) {
            console.log(`${imc.toFixed(2)} de IMC. Você está com sobrepeso.`)
        }   else if (imc >= 30 && imc <= 34.9) {
            console.log(`${imc.toFixed(2)} de IMC. Você está com obesidade grau 1.`)
        }   else if (imc >= 35 && imc <= 39.9) {
            console.log(`${imc.toFixed(2)} de IMC. Você está com obesidade grau 2.`)
        }   else {
            console.log(`${imc.toFixed(2)} de IMC. Você está com obesidade grau 3.`)
        }
    }
}