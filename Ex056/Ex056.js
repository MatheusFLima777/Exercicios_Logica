const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function ask(question) {
  return new Promise((resolve) => rl.question(question, resolve));
}

(async () => {
  let maior = null;
  let menor = null;

  while (true) {
    const numero = Number(await ask("Digite um número (ou 0 para sair): "));

    if (numero === 0) {
      break;
    }

    if (maior === null || numero > maior) {
      maior = numero;
    }

    if (menor === null || numero < menor) {
      menor = numero;
    }
  }

  if (maior === null) {
    console.log("\nNenhum número foi digitado.");
  } else {
    console.log(`\nMaior número digitado: ${maior}`);
    console.log(`Menor número digitado: ${menor}`);
  }

  rl.close();
})();
