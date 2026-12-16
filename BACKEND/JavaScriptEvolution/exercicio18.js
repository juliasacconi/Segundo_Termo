// EXERCICIO 18 - COMO DEVE FICAR

// Utilize fs.readFileSync() e JSON.parse()
// Mouse: 10 x R$ 89.90 = R$ 899.00
// Teclado: 5 x R$ 150.00 = R$ 750.00
// Total: 15 unidades | R$ 1649.00

const fs = require('fs');

const dados = fs.readFileSync('produtos.json', 'utf-8');
const produtos = JSON.parse(dados);

let totalUnidades = 0;
let valorTotalEstoque = 0;

console.log('--- RELATÓRIO DE ESTOQUE ---');

produtos.forEach(p => {
    const subtotal = p.quantidade * p.preco;
    totalUnidades += p.quantidade;
    valorTotalEstoque += subtotal;
    
    console.log(`${p.nome}: ${p.quantidade} x R$ ${p.preco.toFixed(2)} = R$ ${subtotal.toFixed(2)}`);
});

console.log('----------------------------');
console.log(`Total de registros: ${produtos.length}`);
console.log(`Total: ${totalUnidades} unidades | R$ ${valorTotalEstoque.toFixed(2)}`);

function pesquisarPorId(id) {
    const encontrado = produtos.find(p => p.id === id);
    console.log(`\nBusca pelo ID ${id}:`, encontrado || 'Produto não encontrado.');
}

pesquisarPorId(1);