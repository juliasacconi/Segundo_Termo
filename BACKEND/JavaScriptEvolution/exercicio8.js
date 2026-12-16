// EXERCICIO 08 - COMO DEVE FICAR

// Usuario: admin | Senha: 1234 -> Acesso permitido

const readline = require("readline-sync");

const usuario = readline.question("Usuario: ");
const senha = readline.question("Senha: "); 

while (usuario != "instrutor" || senha != "1234") {
    console.log("Usuario ou senha incorretos. Tente novamente.");
    const usuario = readline.question("Usuario: ");
    const senha = readline.question("Senha: "); 
    
}

console.log(`Usuario: ${usuario} | Senha: ${senha} = Acesso permitido`);