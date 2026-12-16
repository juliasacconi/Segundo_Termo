// EXERCICIO 06 - COMO DEVE FICAR

// Compra: R$ 400.00 | Desconto: R$ 40.00
// Total: R$ 360.00

const readline = require("readline-sync");

const compra = readline.questionFloat("Compra: ");

if (compra < 100) {
    console.log(`Compra: R$ ${compra.toFixed(2)} | Desconto: R$ 0.00`);
    console.log(`Total: R$ ${compra.toFixed(2)}`);
} else if (compra >= 100 && compra <= 300) {
    const desconto = compra * 0.05;
    const total = compra - desconto;
    console.log(`Compra: R$ ${compra.toFixed(2)} | Desconto: R$ ${desconto.toFixed(2)}`);
    console.log(`Total: R$ ${total.toFixed(2)}`);
} else if (compra > 300 && compra <= 500) {
    const desconto = compra * 0.10;
    const total = compra - desconto;
    console.log(`Compra: R$ ${compra.toFixed(2)} | Desconto: R$ ${desconto.toFixed(2)}`);
    console.log(`Total: R$ ${total.toFixed(2)}`);
} else {
    const desconto = compra * 0.15;
    const total = compra - desconto;
    console.log(`Compra: R$ ${compra.toFixed(2)} | Desconto: R$ ${desconto.toFixed(2)}`);
    console.log(`Total: R$ ${total.toFixed(2)}`);
}