// EXERCICIO 02 - COMO DEVE FICAR

// 20 e 6 -> Soma: 26 | Subtracao: 14
// Multiplicacao: 120 | Divisao: 3.33 | Resto: 2

const readline = require("readline-sync");

const number1 = readline.questionInt("Numero 1: ");
const number2 = readline.questionInt("Numero 2: ");

console.log(`${number1} e ${number2} -> Soma: ${number1 + number2} | Subtracao: ${number1 - number2}`);

console.log(`Multiplicacao: ${number1 * number2} | Divisao: ${(number1 / number2).toFixed(2)} | Resto: ${number1 % number2}`);
