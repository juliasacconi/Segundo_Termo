// EXERCICIO 18 - COMO DEVE FICAR

// Utilize fs.readFileSync() e JSON.parse()
// Mouse: 10 x R$ 89.90 = R$ 899.00
// Teclado: 5 x R$ 150.00 = R$ 750.00
// Total: 15 unidades | R$ 1649.00

const fs = require('fs');

try {
  const dadosBrutos = fs.readFileSync('produtos.json', 'utf-8');
  const produtos = JSON.parse(dadosBrutos);

  let totalUnidades = 0;
  let valorFinanceiroTotal = 0;

  console.log('--- LISTA DE PRODUTOS ---');
  
  produtos.forEach((produto) => {
    const subtotal = produto.quantidade * produto.preco;
    
    totalUnidades += produto.quantidade;
    valorFinanceiroTotal += subtotal;

    console.log(
      `${produto.nome}: ${produto.quantidade} x R$ ${produto.preco.toFixed(2)} = R$ ${subtotal.toFixed(2)}`
    );
  });


  console.log('-------------------------');
  console.log(`Total de registros: ${produtos.length}`);
  console.log(`Total: ${totalUnidades} unidades | R$ ${valorFinanceiroTotal.toFixed(2)}`);

  const idBusca = 2; 
  const produtoEncontrado = produtos.find((p) => p.id == idBusca);

  console.log('\n--- PESQUISA POR ID ---');
  if (produtoEncontrado) {
    console.log(`ID ${idBusca} encontrado: ${produtoEncontrado.nome} (R$ ${produtoEncontrado.preco.toFixed(2)})`);
  } else {
    console.log(`Produto com ID ${idBusca} não encontrado.`);
  }

} catch (erro) {
  console.error('Erro ao ler ou processar o arquivo produtos.json:', erro.message);
}