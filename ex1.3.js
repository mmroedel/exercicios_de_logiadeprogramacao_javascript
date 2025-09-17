/* 3- Programa que leia e informe: 
base e altura para: Área e perímetro de um RETÂNGULO
lado: Área e perímetro de um QUADRADO 
raio: Área e perímetro de uma CIRCUNFERÊNCIA
três lados: Área e perímetro de um TRIÂNGULO*/
// por Murilo Röedel

const PromptSync = require("prompt-sync")();
console.log("----------------Calculadora de geometria plana básica----------------");
console.log("Opções: 1-Retângulo, 2-Quadrado, 3-Circunferência e 4-Triângulo");
var opcao = (parseInt(PromptSync("Digite a opção desejada: ")));
switch (opcao) {
    case 1:
        console.log("Opção 1-Retângulo escolhida");
        let baseret =(Number(PromptSync("Informe a base do retângulo em metros: ")));
        let alturaret =(Number(PromptSync("Informe a altura do retângulo em metros: ")));
        let arearet = (baseret *alturaret);
        let perimetroret = (baseret*2)+(alturaret*2)
        console.log("A área do retângulo é:",arearet.toFixed(2),"m. O perímetro do retângulo é:",perimetroret.toFixed(2),"m.")
        break;
    case 2:
        console.log("Opção 2-Quadrado escolhida");
        let ladoqua =(Number(PromptSync("Informe o lado do quadrado em metros: ")))
        let areaqua = (ladoqua*ladoqua);
        let perimetroqua = (ladoqua*4);
        console.log("A área do Quadrado é:",areaqua.toFixed(2),"m. O perímetro do quadrado é:",perimetroqua.toFixed(2),"m.")
    case 3: 
        console.log("Opção 3-Circunferência escolhida");
        let raio =(Number(PromptSync("Informe o raio da circunferência em metros: ")))
        let  areacirc = (2*3,1415*(raio*raio));
        let perimetrocirc = (2*3,1415*raio);
        console.log("A área da circunferência é:",areacirc.toFixed(2),"m. O perímetro da circunferência é:",perimetrocirc.toFixed(2),"m.")
    case 4: 
        console.log("Opção 4-Triângulo escolhida")
        let lado1 = (Number(PromptSync("Informe um lado do triângulo em metros: ")));
        let lado2 = (Number(PromptSync("Informe outro lado do triângulo em metros: ")));
        let lado3 = (Number(PromptSync("Informe o último lado do triângulo em metros: ")));
        let perimetrotri = (lado1+lado2+lado3);
        console.log("O perímetro do triângulo é:",perimetrotri.toFixed(2),"m.");
        
    default:
        console.log("Resposta incorreta. Reinicie a calculadora")
        break;
}

