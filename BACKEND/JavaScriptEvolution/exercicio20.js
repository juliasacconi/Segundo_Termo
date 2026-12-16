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