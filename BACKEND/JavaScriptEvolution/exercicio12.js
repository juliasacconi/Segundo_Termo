// EXERCICIO 12 - COMO DEVE FICAR

// 1 - Adicionar | 2 - Listar | 3 - Pesquisar | 0 - Sair

const readline = require("readline-sync");

let produtos = [];
let opcao = "";

while (opcao != "0") {
    opcao = readline.question("1 - Adicionar\n2 - Listar\n3 - Pesquisar\n0 - Sair");

    if (opcao == "1") {
        let nome = readline.question("\nNome do produto:\n");
        produtos.push(nome);
        console.log("\nProduto adicionado.\n");
    }

    else if (opcao == "2") {
        console.log("\nProdutos:\n");
        console.log(produtos);
    }

    else if (opcao == "3") {
        let busca = readline.question("Produto para pesquisar:");
        if (produtos.includes(busca)) {
            console.log("Produto encontrado:", busca);
        } else {
            console.log("Produto não encontrado.");
        }
    }

    else if (opcao == "0") {
        console.log("Saindo...");
    }

    else {
        console.log("Opção inválida.");
    }
}