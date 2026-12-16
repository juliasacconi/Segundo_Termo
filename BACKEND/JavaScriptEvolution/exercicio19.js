// EXERCICIO 19 - COMO DEVE FICAR

// carregarProdutos() | salvarProdutos()
// cadastrarProduto() | listarProdutos()
// buscarIndice(produtos, id)
// atualizarProduto() | excluirProduto()

const fs = require('fs');
const readline = require('readline-sync');

const ARQUIVO = 'produtos.json';

function carregarProdutos() {
    if (!fs.existsSync(ARQUIVO)) {
        return [];
    }
    const dados = fs.readFileSync(ARQUIVO, 'utf-8');
    return JSON.parse(dados);
}

function salvarProdutos(produtos) {
    fs.writeFileSync(ARQUIVO, JSON.stringify(produtos, null, 2));
}

function buscarIndice(produtos, id) {
    return produtos.findIndex(p => p.id === id);
}

function cadastrarProduto(produtos) {
    const id = readline.questionInt('ID do produto: ');
    if (buscarIndice(produtos, id) !== -1) {
        console.log('Erro: Já existe um produto com esse ID.');
        return;
    }
    const nome = readline.question('Nome: ');
    const quantidade = readline.questionInt('Quantidade: ');
    const preco = readline.questionFloat('Preço: ');

    produtos.push({ id, nome, quantidade, preco });
    salvarProdutos(produtos);
    console.log('Produto cadastrado e salvo!');
}

function listarProdutos(produtos) {
    console.log('\n--- LISTA DE PRODUTOS ---');
    if (produtos.length === 0) {
        console.log('Nenhum produto cadastrado.');
        return;
    }
    produtos.forEach(p => {
        console.log(`[ID: ${p.id}] ${p.nome} - Qtd: ${p.quantidade} | R$ ${p.preco.toFixed(2)}`);
    });
}

function atualizarProduto(produtos) {
    const id = readline.questionInt('ID do produto para atualizar: ');
    const indice = buscarIndice(produtos, id);

    if (indice === -1) {
        console.log('Produto não encontrado.');
        return;
    }

    produtos[indice].nome = readline.question(`Novo nome (${produtos[indice].nome}): `) || produtos[indice].nome;
    produtos[indice].quantidade = readline.questionInt('Nova quantidade: ');
    produtos[indice].preco = readline.questionFloat('Novo preço: ');

    salvarProdutos(produtos);
    console.log('Produto atualizado e salvo!');
}

function excluirProduto(produtos) {
    const id = readline.questionInt('ID do produto para excluir: ');
    const indice = buscarIndice(produtos, id);

    if (indice === -1) {
        console.log('Produto não encontrado.');
        return;
    }

    produtos.splice(indice, 1);
    salvarProdutos(produtos);
    console.log('Produto excluído com sucesso!');
}

let produtos = carregarProdutos();
let opcao = -1;

while (opcao !== 0) {
    console.log('\n1. Cadastrar | 2. Listar | 3. Buscar | 4. Atualizar | 5. Excluir | 0. Sair');
    opcao = readline.questionInt('Escolha uma opção: ');

    switch (opcao) {
        case 1:
            cadastrarProduto(produtos);
            break;
        case 2:
            listarProdutos(produtos);
            break;
        case 3:
            const idBusca = readline.questionInt('ID para buscar: ');
            const idx = buscarIndice(produtos, idBusca);
            console.log(idx !== -1 ? produtos[idx] : 'Produto não encontrado.');
            break;
        case 4:
            atualizarProduto(produtos);
            break;
        case 5:
            excluirProduto(produtos);
            break;
        case 0:
            console.log('Saindo...');
            break;
        default:
            console.log('Opção inválida.');
    }
}