/*9- Programa que lê três notas de um aluno, calcule a média aritmética. Se o a nota for maior ou igual a 7, exiba "Aprovado", se a nota for menor que 7 e
 caso contrário, exiba "Reprovado"
//por Murilo Röedel
*/

const PromptSync = require("prompt-sync")();

let n1 = Number(PromptSync("Digite a primeira nota: "));
let n2 = Number(PromptSync("Digite a segunda nota: "));
let n3 = Number(PromptSync("Digite a terceira nota: "));

let media = (n1 + n2 + n3) / 3;

if (media >= 7) {
    console.log("Aprovado! Sua média foi:", media.toFixed(2));
} 
else {
    console.log("Reprovado! Sua média foi:", media.toFixed(2));
}