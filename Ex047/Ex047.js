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
  let numSecreto = 42;

  while (numero !== numSecreto) {
    const entrada = await ask("Digite um número: ");
    numero = Number(entrada);

    if (numero != 42) {
      console.log("Número inválido. Tente novamente.\n");
    }
    else{
        console.log("Você acertou!");
    }
  }

  

  rl.close();
})();
