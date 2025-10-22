const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function ask(question) {
  return new Promise((resolve) => rl.question(question, resolve));
}

(async () => {
  let numero = 0;

  while (numero <= 0) {
    const entrada = await ask("Digite um número maior que 0: ");
    numero = Number(entrada);

    if (numero <= 0) {
      console.log("Número inválido. Tente novamente.\n");
    }
  }

  console.log(`noNúmero válido digitado: ${numero}`);

  rl.close();
})();
