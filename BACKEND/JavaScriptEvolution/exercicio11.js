// EXERCICIO 11 - COMO DEVE FICAR

// 80, 50, 90, 60, 100 -> Maior: 100 | Menor: 50
// Media: 76 | >= 70: 3 | Abaixo de 70: 2

const readline = require("readline-sync");

console.log(" --- ANALISE DE NOTAS --- \n");

const notas = [];

for (let i = 1; i <= 5; i++) {
    const nota = readline.questionFloat(`Nota ${i}: `);
    notas.push(nota);
}

const maiorNota = Math.max(...notas);
const menorNota = Math.min(...notas);
const media = notas.reduce((acc, curr) => acc + curr, 0) / notas.length;
const notasAcima70 = notas.filter(nota => nota >= 70).length;
const notasAbaixo70 = notas.filter(nota => nota < 70).length;


console.log(`\n --- resultados --- \n`);


console.log(`Maior nota: ${maiorNota}`);
console.log(`Menor nota: ${menorNota}`);
console.log(`Média: ${media.toFixed(2)}`);
console.log(`Notas acima de 70: ${notasAcima70}`);
console.log(`Notas abaixo de 70: ${notasAbaixo70}`);
console.log(`Abaixo de 70: ${notasAbaixo70}`);