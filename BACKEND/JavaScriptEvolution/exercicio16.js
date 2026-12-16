// EXERCICIO 16 - COMO DEVE FICAR

// Amplie o exercício 15 para alterar nome, preço ou quantidade e excluir pelo ID. Use a função de busca e trate IDs inexistentes. O CRUD ainda funciona somente em memória.

// 1 - Cadastrar | 2 - Listar | 3 - Buscar
// 4 - Atualizar | 5 - Excluir | 0 - Sair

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
    opcao = readline.question("\n1 - Cadastrar | 2 - Listar | 3 - Buscar | 4 - Atualizar | 5 - Excluir | 0 - Sair: \n");

    if (opcao == "1") {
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
        if (produtos.length == 0) {
            console.log("Nenhum produto cadastrado.");
        } else {
            for (let i = 0; i < produtos.length; i++) {
                console.log(produtos[i]);
            }
        }

    } else if (opcao == "3") {
        let idBusca = readline.questionInt("Digite o ID do produto: ");
        let indice = buscarIndice(produtos, idBusca);

        if (indice != -1) {
            console.log("Produto encontrado:", produtos[indice]);
        } else {
            console.log("Erro: Produto não encontrado!");
        }

    } else if (opcao == "4") {
        let idBusca = readline.questionInt("\nDigite o ID do produto para atualizar: \n");
        let indice = buscarIndice(produtos, idBusca);

        if (indice != -1) {
            console.log("\nProduto atual:", produtos[indice]);
            let campo = readline.question("\nO que deseja alterar? (1 - Nome | 2 - Preco | 3 - Quantidade): \n");

            if (campo === "1") {
                produtos[indice].nome = readline.question("Novo nome: ");
                console.log("Nome atualizado com sucesso!");
            } else if (campo === "2") {
                produtos[indice].preco = readline.questionFloat("Novo preco: ");
                console.log("Preco atualizado com sucesso!");
            } else if (campo === "3") {
                produtos[indice].quantidade = readline.questionInt("Nova quantidade: ");
                console.log("Quantidade atualizada com sucesso!");
            } else {
                console.log("Opcao de campo invalida!");
            }
        } else {
            console.log("Erro: Produto não encontrado!");
        }

    } else if (opcao == "5") {
        let idBusca = readline.questionInt("\nDigite o ID do produto para excluir: \n");
        let indice = buscarIndice(produtos, idBusca);

        if (indice != -1) {
            let removido = produtos.splice(indice, 1);
            console.log("Produto excluido com sucesso:", removido[0].nome);
        } else {
            console.log("Erro: Produto não encontrado!");
        }
    }
}