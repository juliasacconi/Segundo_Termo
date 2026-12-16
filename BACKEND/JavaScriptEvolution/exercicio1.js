// EXERCICIO 01 - COMO DEVE FICAR

// Nome: Gabriel | Idade: 17 | Cidade: Limeira
// Ola, Gabriel! Voce tem 17 anos e mora em Limeira.

const readline = require("readline-sync");

const nome = readline.question("Nome: ");
const idade = readline.questionInt("Idade: ");
const cidade = readline.question("Cidade: ");

console.log(`Nome: ${nome} | Idade: ${idade} | Cidade: ${cidade}`);
console.log(`Ola, ${nome}! Voce tem ${idade} anos e mora em ${cidade}.`);