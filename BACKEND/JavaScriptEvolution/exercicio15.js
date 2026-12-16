// EXERCICIO 15 - COMO DEVE FICAR

// Amplie o exercício 14. Crie buscarIndice(produtos, id), que retorna a posição no array ou -1 se não encontrar. Solicite um ID e mostre os dados ou uma mensagem de erro.

// function buscarIndice(produtos, id) {
// Percorra o array e compare os IDs
// }

const readline = require("readline-sync");

let produtos = [];
let proximoId = 1;
let opcao = "";

function buscarIndice(produtos, id) {
    for (let i = 0; i < produtos.length; i++) {
        if (produtos[i].id === id) {
            return i;
        }
    }
    return -1;
}


while (opcao != "0") {
    opcao = readline.question("\n1 - Cadastrar | 2 - Listar | 3 - Buscar por ID | 0 - Sair\n");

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

    } else if (opcao == "3") {
        let idBusca = readline.questionInt("Digite o ID do produto: ");
        let indice = buscarIndice(produtos, idBusca);

        if (indice != -1) {
            console.log("Produto encontrado:", produtos[indice]);
        } else {
            console.log("Erro: Produto não encontrado!");
        }
    }
}
