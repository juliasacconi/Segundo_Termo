// EXERCICIO 05 - COMO DEVE FICAR

// Media: 65 -> Recuperacao

const readline = require("readline-sync");

const nome = readline.question("Nome: ");
const media = readline.questionFloat("Media: ");

if (media >= 70) {
    console.log(`Media: ${media} | Aprovado`);
} else if (media < 70 && media >= 50) {
    console.log(`Media: ${media} | Recuperacao`);
} else if (media < 50) {
    console.log(`Media: ${media} | Reprovado`);
} else {
    console.log("Nota Inválida");
}

