// EXERCICIO 09 - COMO DEVE FICAR

// function somar(a, b) { /* implemente */ }

const readline = require("readline-sync");

console.log("\n --- CALCULADORA --- \n");


console.log("Escolha uma operacao:");
console.log("1 - Soma");
console.log("2 - Subtracao");
console.log("3 - Multiplicacao");
console.log("4 - Divisao");

const operacao = readline.questionInt("\nDigite o numero da operacao: ");

const a = readline.questionFloat("\nDigite o valor de a: ");
const b = readline.questionFloat("Digite o valor de b: ");

function somar(a, b) {
    return a + b;
}   
function subtrair(a, b) {
    return a - b;
}   
function multiplicar(a, b) {
    return a * b;
}
function dividir(a, b) {
    return a / b;
}

let total;
if (operacao === 1) total = a + b;
else if (operacao === 2) total = a - b;
else if (operacao === 3) total = a * b;
else if (operacao === 4) total = a / b;
else {
    console.log("Operacao invalida!");
    total = 0;
}

console.log(`\n --- Resultado: ${total} --- \n`);
