/**11- Programa que le o peso e altura, e informa. Então informa o índice de massa corporal da pessoa:
 * por Murilo Röedel
 */
const PromptSync = require("prompt-sync")();

let peso = Number(PromptSync("Digite seu peso em kg: "));
let altura = Number(PromptSync("Digite sua altura em metros: "));

let imc = peso / (altura**2);

console.log("Seu índice de massa corporal (IMC) é:", imc.toFixed(2));

