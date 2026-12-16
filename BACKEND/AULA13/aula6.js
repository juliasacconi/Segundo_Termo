const input = require ("prompt-sync")({sigint: true});
const produtos = [
    {id: 10, nome: "agua", quanyidade: 10},
    {id: 20, nome: "suco", quantidade: 5}
]

function buscarIndice(produtos, id) {
for (let i = 0; i < produtos.length; i++) {
        if (produtos[i].id === id) {
            return i;
        }
    }
    return -1;
}

function cadastrarProduto(id,nome, quantidade) {
    if (!Number.isInteger(id) || id <= 0) {
        console.log("O ID deve ser um numero inteiro positivo.");
        return;
    }
    const produto = {
        id: id,
        nome: nome,
        qunatidade: quantidade
    };
    produtos.push(produto);
}


function listarProdutos() {
    for (let i = 0; i<produtos.length; i++) {
        console.log("ID:", produtos[i].id, "-", produtos[i].nome, "- Quantidade:", produtos[i].quantidade);
    }
}

const id = Number(input("ID do produto: "));
const nome = input("Nome do produto: ");
const quantidade = Number(input("Quantidade do produto: "));

cadastrarProduto(id, nome, quantidade)
listarProdutos();