const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function ask(question) {
  return new Promise((resolve) => rl.question(question, resolve));
}

(async () => {
    const nome = await ask(`Digite o seu nome: `);

function saudarUsuario(nome) {

    console.log(`Olá, ${nome}! \n Tenha um bom dia!`);
    
}
saudarUsuario(nome);
  rl.close();
})();
