// EXERCICIO 04 - COMO DEVE FICAR

// Pedro | 80, 70, 90, 100 -> Media: 85.00

const readline = require("readline-sync");

const nome = readline.question("Nome: ");

const nota1 = readline.questionFloat("Nota 1: ");
const nota2 = readline.questionFloat("Nota 2: ");
const nota3 = readline.questionFloat("Nota 3: ");
const nota4 = readline.questionFloat("Nota 4: ");

const media = (nota1 + nota2 + nota3 + nota4) / 4;

console.log(`${nome} | ${nota1}, ${nota2}, ${nota3}, ${nota4} | Media: ${media.toFixed(2)}`);  