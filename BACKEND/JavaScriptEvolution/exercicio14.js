// EXERCICIO 14 - COMO DEVE FICAR

// 1 - Cadastrar | 2 - Listar | 0 - Sair

const readline = require("readline-sync");

let produtos = [];
let proximoId = 1;
let opcao = "";

while (opcao != "0") {
    opcao = readline.question("\n1 - Cadastrar | 2 - Listar | 0 - Sair\n");

    if (opcao === "1") {
        let nome = readline.question("\nNome do produto:\n");
        let preco = readline.questionFloat("Preco: \n");
        let quantidade = readline.questionInt("Quantidade: \n");

        produtos.push({
            id: proximoId++,
            nome: nome,
            preco: preco,
            quantidade: quantidade
        });
        console.log("\nProduto cadastrado!\n");

    } else if (opcao == "2") {
        console.clear();
        for (let i = 0; i < produtos.length; i++) {
            console.log(produtos[i]);
        }
    }
}