//5- Ler um número e informar se é primo ou não
//por Murilo Röedel

const PromptSync = require("prompt-sync")();
var numero = Number(PromptSync("Quer saber se um número é primo: Digite um número interiro e descubra: "));
if (numero%numero===1) {
    console.log("O número digitado é considerado um número \n não primo!")
}
else {
    console.log("O número digitado é considerado um número \n Primo!")
}
