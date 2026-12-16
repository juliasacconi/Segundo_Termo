// EXERCICIO 10 - COMO DEVE FICAR

// 1 - Gabriel
// 2 - Maria
// ...
// Total: 5

const readline = require("readline-sync");

const nomes = [];

for (let i = 1; i <= 5; i++) {
  const nome = readline.question(`Digite o nome ${i}: `);
  nomes.push(nome);
}

console.log(`\n --- Lista de nomes --- \n`);

for (let i = 0; i < nomes.length; i++) {
  console.log(`${i + 1} - ${nomes[i]}`);
}

console.log(`\n Total: ${nomes.length}`);