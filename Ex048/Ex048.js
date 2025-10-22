const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function ask(question) {
  return new Promise((resolve) => rl.question(question, resolve));
}

(async () => {
  let soma = 0;
  let numero;

  console.log("Digite números para somar. Digite -1 para encerrar.");

  while (true) {
    const entrada = await ask("Número: ");
    numero = Number(entrada);

    if (numero === -1) {
      break;
    }

    soma += numero;
  }

  console.log(`\nA soma total é: ${soma}`);
  rl.close();
})();
