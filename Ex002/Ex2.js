const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function ask(question) {
  return new Promise(resolve => rl.question(question, resolve));
}

(async () => {
  const nome = await ask('Digite seu nome: ');
  const sobrenome = await ask('Digite seu sobrenome: ');
console.log(`Olá, ${nome}`, `${sobrenome}`);
  rl.close();
})();