// EXERCICIO 13 - COMO DEVE FICAR

// { id: 1, nome: "Mouse", preco: 89.90, quantidade: 10 }

const readline = require("readline-sync");

let nome = readline.question("\nNome do produto:\n");
let preco = readline.questionInt("Preco do produto: ");
let quantidade = readline.questionInt("Quantidade: ");

let produto = {
    id: 1,
    nome: nome,
    preco: preco,
    quantidade: quantidade
};

let valorEstoque = produto.preco * produto.quantidade;

console.log("\n" + JSON.stringify(produto));
console.log("\nValor total em estoque: R$" + valorEstoque.toFixed(2));