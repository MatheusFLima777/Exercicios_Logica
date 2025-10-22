const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function ask(question) {
  return new Promise((resolve) => rl.question(question, resolve));
}

(async () => {

function mostrarBoasVindas() {
    console.log(`Bem-vindo ao nosso programa!`);
    
}
mostrarBoasVindas();
  rl.close();
})();
