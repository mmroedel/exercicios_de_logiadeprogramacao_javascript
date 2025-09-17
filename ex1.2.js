//2- Ler três (3) números e mostrar o maior deles:
// Por Murilo Röedel
const PromptSync = require("prompt-sync")();
let n1 = (Number(PromptSync("Digite um primeiro número: ")))
let n2 = (Number(PromptSync("Digite um segundo número: ")))
let n3 = (Number(PromptSync("Digite um terceiro número: ")))
if (n1>n2 && n1>n3) {
    console.log("O maior número é",n1);
}
else if (n2>n1 && n2>n3) {
    console.log("O maior número é", n2);
} 
else {
    console.log("O maior número é", n3);
}