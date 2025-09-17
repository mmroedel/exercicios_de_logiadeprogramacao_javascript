//7-Programa que recebe um número de 1 a 20 em algarismo e devolva ele escrito por extenso
//por Murilo Röedel

const PromptSync = require("prompt-sync")();

let numero = Number(PromptSync("Digite um número de 1 a 20: "));
if (numero == 1) {
    resultado = "um";
}
else if (numero == 2) {
    resultado = "dois";
}
else if (numero == 3) {
    resultado = "três";
}
else if (numero == 4) {
    resultado = "quatro";
}
else if (numero == 5) {
    resultado = "cinco";
}
else if (numero == 6) {
    resultado = "seis";
}
else if (numero == 7) {
    resultado = "sete";
}
else if (numero == 8) {
    resultado = "oito";
}
else if (numero == 9) {
    resultado = "nove";
}
else if (numero == 10) {
    resultado = "dez";
}
else if (numero == 11) {
    resultado = "onze";
}
else if (numero == 12) {
    resultado = "doze";
}
else if (numero == 13) {
    resultado = "treze";
}
else if (numero ==  14) {
    resultado = "quatorze";
}
else if (numero == 15) {
    resultado = "quinze";
}
else if (numero == 16) {
    resultado = "dezesseis";
}
else if (numero == 17) {
    resultado = "dezessete";
}
else if (numero == 18) {
    resultado = "dezoito";
}
else if (numero == 19) {
    resultado = "dezenove";
}
else if (numero == 20) {
    resultado = "vinte";
}
else {
    resultado = "Número fora do intervalo";
}

console.log(resultado);
