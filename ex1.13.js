//Jogo do dado: O vencedor é o jogador que tirar o maior número no dado.
//por Murilo Röedel
const prompt = require('prompt-sync')();

console.log("Jogo do Dado");
console.log("Jogador 1, pressione Enter para rolar o dado.");
prompt();
const jogador1 = Math.floor(Math.random() * 6) + 1;
console.log(`Jogador 1 tirou: ${jogador1}`);

console.log("Jogador 2, pressione Enter para rolar o dado.");
prompt();
const jogador2 = Math.floor(Math.random() * 6) + 1;
console.log(`Jogador 2 tirou: ${jogador2}`);

if (jogador1 > jogador2) {
    console.log("Jogador 1 vence!");
} else if (jogador2 > jogador1) {
    console.log("Jogador 2 vence!");
} else {
    console.log("Empate!");
}
