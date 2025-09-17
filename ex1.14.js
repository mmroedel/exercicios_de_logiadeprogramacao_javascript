//14- Reversor de strings
//por Murilo Röedel
const prompt = require('prompt-sync')();

console.log("Reversor de Strings");
const entrada = prompt("Digite uma palavra ou número para ser invertido: ");
entrada.split('');
const invertido = entrada.split('').reverse().join('');
console.log(`O valor invertido é: ${invertido}`);