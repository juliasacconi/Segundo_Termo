// EXERCICIO 03 - COMO DEVE FICAR

// Salgado | R$ 6.50 | Quantidade: 3
// Total: R$ 19.50

const readline = require("readline-sync");

const produto = readline.question("Produto: ");
const preco = readline.questionFloat("Preco: ");
const quantidade = readline.questionInt("Quantidade: ");

console.log(`${produto} | R$ ${preco.toFixed(2)} | Quantidade: ${quantidade}`);
console.log(`Total: R$ ${(preco * quantidade).toFixed(2)}`);