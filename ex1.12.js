//12 - Calculadora básica que realiza as quatro operações matemáticas
//por Murilo Röedel
const prompt = require('prompt-sync')();

console.log("Calculadora Básica");
console.log("Escolha a operação:");
console.log("1 - Adição (+)");
console.log("2 - Subtração (-)");
console.log("3 - Multiplicação (*)");
console.log("4 - Divisão (/)");

const operacao = prompt("Digite o número da operação desejada (1/2/3/4): ");

const num1 = parseFloat(prompt("Digite o primeiro número: "));
const num2 = parseFloat(prompt("Digite o segundo número: "));

let resultado;

switch (operacao) {
    case '1':
        resultado = num1 + num2;
        console.log(`${num1} + ${num2} = ${resultado}`);
        break;
    case '2':
        resultado = num1 - num2;
        console.log(`${num1} - ${num2} = ${resultado}`);
        break;
    case '3':
        resultado = num1 * num2;
        console.log (`${num1} * ${num2} = ${resultado}`);
        break;
    case '4':
        if (num2 !== 0) {
            resultado = num1 / num2;
            console.log(`${num1} / ${num2} = ${resultado}`);
        } else {
            console.log("Erro: Divisão por zero não é permitida.");
        }
        break;
    default:
        console.log("Operação inválida. Por favor, escolha uma operação entre 1 e 4.");
        break;
}