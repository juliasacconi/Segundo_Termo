// EXERCICIO 17 - COMO DEVE FICAR

// const fs = require("fs");
// Utilize JSON.stringify() e fs.writeFileSync()

const fs = require("fs");
const readline = require("readline-sync");

const produtos = [];

console.log("--- Cadastro de Produtos ---");

while (true) {
  const nome = readline.question("\nNome do produto (ou 'sair' para encerrar): ");

  if (nome.toLowerCase() === "sair") {
    break;
  }

  const preco = readline.questionFloat("\nPreco do produto: ");
  const quantidade = readline.questionInt("\nQuantidade em estoque: ");

  produtos.push({ nome, preco, quantidade });
  console.log("\nProduto adicionado!\n");
}

fs.writeFileSync("produtos.json", JSON.stringify(produtos, null, 2));
console.log("\nDados salvos em 'produtos.json'!");