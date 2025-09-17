//4- Ler uma temperatura em Fahrenheit e converte-la para celsius
//por Murilo Röedel

const PromptSync = require("prompt-sync")();

let Fahrenheit = Number(PromptSync("Digite a temperatura em graus Fahrenheit para converte-la para graus celsius: "));
let celsius = ((Fahrenheit-32)/1.8);

console.log("A temperatura informada foi: ",Fahrenheit);
console.log("A temperatura convertida é: ",celsius.toFixed(2),"°C");