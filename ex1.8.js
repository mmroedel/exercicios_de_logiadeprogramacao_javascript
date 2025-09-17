//8-Programa que leia 5 números e informe a média entre eles
//por Murilo Röedel

const PromptSync = require("prompt-sync")();

let numero = Number(PromptSync("Digite o primeiro número: "));
let numero2 = Number(PromptSync("Digite o segundo número: "));
let numero3 = Number(PromptSync("Digite o terceiro número: "));
let numero4 = Number(PromptSync("Digite o quarto número: "));
let numero5 = Number(PromptSync("Digite o quinto número: "));

let media = (numero + numero2 + numero3 + numero4 + numero5) / 5;

console.log("A média entre os números digitados é:", media);