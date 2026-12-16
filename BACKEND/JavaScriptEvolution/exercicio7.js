// EXERCICIO 07 - COMO DEVE FICAR

// 7 x 1 = 7
// ...
// 7 x 10 = 70

const readline = require("readline-sync");

const numero = readline.questionInt("\n Numero: ");
console.log(`\n....................`);


for (let i = 1; i <= 10; i++) {
    console.log(`${numero} x ${i} = ${numero * i}`);
}