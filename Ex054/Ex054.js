const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function ask(question) {
  return new Promise((resolve) => rl.question(question, resolve));
}

(async () => {
  const N = Number(await ask("Digite a quantidade de termos da sequência de Fibonacci: "));

  let termo1 = 0;
  let termo2 = 1;
  let contador = 0;

  console.log("Sequência de Fibonacci:");

  while (contador < N) {
    console.log(termo1);
    const proximo = termo1 + termo2;
    termo1 = termo2;
    termo2 = proximo;
    contador++;
  }

  rl.close();
})();
