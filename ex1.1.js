//1 -Leitura de um número do teclado, definir se é par ou ímpar:
//por Murilo Röedel

const PromptSync = require("prompt-sync")();
let numero = (parseInt(PromptSync("Digite um número inteiro: ")))

if (numero%2===0) {
    console.log("O número digitado (",numero,") é PAR!")
}
else {
    console.log("O número digitado (",numero,") é ÍMPAR!")
}