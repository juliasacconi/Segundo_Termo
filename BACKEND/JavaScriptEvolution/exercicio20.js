// EXERCICIO 20 - COMO DEVE FICAR

// Uma loja de informática precisa de um sistema de estoque no terminal. Amplie o CRUD anterior e implemente todas as opções abaixo.

// 1 - Cadastrar produto 5 - Excluir produto
// 2 - Listar produtos 6 - Entrada de estoque
// 3 - Consultar por ID 7 - Saida de estoque
// 4 - Atualizar produto 8 - Relatorio de estoque
// 0 - Encerrar

// { id: 1, nome: "Mouse Gamer", categoria: "Perifericos",
// preco: 89.90, quantidade: 20 }

// Regras de negócio:

// 01 ID automático, único e crescente, inclusive após exclusões e reinícios. Persista o próximo ID.
// 02 Nome não vazio; preço numérico finito e maior que zero.
// 03 Quantidade inteira e não negativa; entradas e saídas inteiras positivas.
// 04 Não altere nem exclua registros inexistentes.
// 05 Não permita saída superior à quantidade disponível.
// 06 Salve todas as alterações no JSON; sinalize estoque abaixo de 5 unidades.

// Exemplo de relatório:

// Mouse Gamer 20 x R$ 89.90 = R$ 1798.00
// Teclado Mecanico 3 x R$ 250.00 = R$ 750.00
// ALERTA: Teclado Mecanico - estoque baixo
// 2 produtos | 23 unidades | Total: R$ 2548.00

const fs = require('fs');
const readline = require('readline-sync');

const ARQUIVO = 'techstore.json';

let dados = { proximoId: 1, produtos: [] };
if (fs.existsSync(ARQUIVO)) {
    dados = JSON.parse(fs.readFileSync(ARQUIVO, 'utf-8'));
}

function salvar() {
    fs.writeFileSync(ARQUIVO, JSON.stringify(dados, null, 2));
}

function buscarPorId(id) {
    for (let i = 0; i < dados.produtos.length; i++) {
        if (dados.produtos[i].id === id) {
            return i;
        }
    }
    return -1;
}

let opcao = -1;

while (opcao !== 0) {
    console.log('\n----------------------------------------------');
    console.log('1 - Cadastrar produto    5 - Excluir produto');
    console.log('2 - Listar produtos      6 - Entrada de estoque');
    console.log('3 - Consultar por ID     7 - Saida de estoque');
    console.log('4 - Atualizar produto    8 - Relatorio de estoque');
    console.log('0 - Encerrar');
    console.log('----------------------------------------------');

    opcao = readline.questionInt('Escolha uma opcao: ');

    if (opcao === 1) {
        console.log('\n--- CADASTRAR PRODUTO ---');
        const nome = readline.question('Nome: ');
        const categoria = readline.question('Categoria: ');
        const preco = readline.questionFloat('Preco: ');
        const quantidade = readline.questionInt('Quantidade inicial: ');

        if (!nome || !categoria || preco <= 0 || quantidade < 0) {
            console.log('Erro: Preencha os dados corretamente.');
        } else {
            dados.produtos.push({
                id: dados.proximoId,
                nome: nome,
                categoria: categoria,
                preco: preco,
                quantidade: quantidade
            });
            console.log(`Produto cadastrado com ID ${dados.proximoId}!`);
            dados.proximoId++;
            salvar();
        }

    } else if (opcao === 2) {
        console.log('\n--- LISTA DE PRODUTOS ---');
        if (dados.produtos.length === 0) {
            console.log('Nenhum produto cadastrado.');
        } else {
            for (let p of dados.produtos) {
                const alerta = p.quantidade < 5 ? ' [ESTOQUE BAIXO]' : '';
                console.log(`[ID: ${p.id}] ${p.nome} (${p.categoria}) | R$ ${p.preco.toFixed(2)} | Qtd: ${p.quantidade}${alerta}`);
            }
        }

    } else if (opcao === 3) {
        const id = readline.questionInt('Digite o ID do produto: ');
        const indice = buscarPorId(id);

        if (indice === -1) {
            console.log('Produto nao encontrado.');
        } else {
            const p = dados.produtos[indice];
            console.log('\n--- DETALHES DO PRODUTO ---');
            console.log(`ID: ${p.id} | Nome: ${p.nome} | Categoria: ${p.categoria}`);
            console.log(`Preco: R$ ${p.preco.toFixed(2)} | Quantidade: ${p.quantidade}`);
            if (p.quantidade < 5) console.log(`ALERTA: ${p.nome} - estoque baixo`);
        }

    } else if (opcao === 4) {
        const id = readline.questionInt('ID do produto para atualizar: ');
        const indice = buscarPorId(id);

        if (indice === -1) {
            console.log('Produto nao encontrado.');
        } else {
            const p = dados.produtos[indice];
            console.log(`Editando: ${p.nome} (deixe vazio para manter)`);

            const novoNome = readline.question(`Novo nome (${p.nome}): `);
            const novaCategoria = readline.question(`Nova categoria (${p.categoria}): `);
            const novoPreco = readline.question(`Novo preco (${p.preco}): `);
            const novaQtd = readline.question(`Nova quantidade (${p.quantidade}): `);

            if (novoNome !== '') p.nome = novoNome;
            if (novaCategoria !== '') p.categoria = novaCategoria;
            if (novoPreco !== '' && Number(novoPreco) > 0) p.preco = Number(novoPreco);
            if (novaQtd !== '' && Number(novaQtd) >= 0) p.quantidade = Number(novaQtd);

            salvar();
            console.log('Produto atualizado!');
        }

    } else if (opcao === 5) {
        const id = readline.questionInt('ID do produto para excluir: ');
        const indice = buscarPorId(id);

        if (indice === -1) {
            console.log('Produto nao encontrado.');
        } else {
            const removido = dados.produtos.splice(indice, 1)[0];
            salvar();
            console.log(`Produto "${removido.nome}" excluido!`);
        }

    } else if (opcao === 6) {
        const id = readline.questionInt('ID do produto para entrada: ');
        const indice = buscarPorId(id);

        if (indice === -1) {
            console.log('Produto nao encontrado.');
        } else {
            const qtd = readline.questionInt('Quantidade a adicionar: ');
            if (qtd > 0) {
                dados.produtos[indice].quantidade += qtd;
                salvar();
                console.log(`Novo estoque: ${dados.produtos[indice].quantidade}`);
            } else {
                console.log('Quantidade invalida.');
            }
        }

    } else if (opcao === 7) {
        const id = readline.questionInt('ID do produto para saida: ');
        const indice = buscarPorId(id);

        if (indice === -1) {
            console.log('Produto nao encontrado.');
        } else {
            const p = dados.produtos[indice];
            const qtd = readline.questionInt(`Quantidade a retirar (Disponivel: ${p.quantidade}): `);

            if (qtd <= 0 || qtd > p.quantidade) {
                console.log('Erro: Quantidade invalida ou maior que o estoque.');
            } else {
                p.quantidade -= qtd;
                salvar();
                console.log(`Estoque restante: ${p.quantidade}`);
                if (p.quantidade < 5) console.log(`ALERTA: ${p.nome} - estoque baixo`);
            }
        }

    } else if (opcao === 8) {
        console.log('\n--- RELATORIO DE ESTOQUE ---');
        if (dados.produtos.length === 0) {
            console.log('Estoque vazio.');
        } else {
            let totalUnidades = 0;
            let valorTotal = 0;

            for (let p of dados.produtos) {
                const subtotal = p.quantidade * p.preco;
                totalUnidades += p.quantidade;
                valorTotal += subtotal;
                console.log(`${p.nome} | ${p.quantidade} x R$ ${p.preco.toFixed(2)} = R$ ${subtotal.toFixed(2)}`);
                if (p.quantidade < 5) console.log(`  -> ALERTA: estoque baixo`);
            }

            console.log(`\n${dados.produtos.length} produtos | ${totalUnidades} unidades | Total: R$ ${valorTotal.toFixed(2)}`);
        }

    } else if (opcao === 0) {
        console.log('Sistema encerrado.');
    } else {
        console.log('Opcao invalida.');
    }
}