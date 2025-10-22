const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function ask(question) {
  return new Promise((resolve) => rl.question(question, resolve));
}

(async () => {
  const num = Number(await ask("Digite um número para calcular o fatorial: "));
  let resultado = 1;
  let contador = num;

  while (contador > 1) {
    resultado *= contador;
    contador--;
  }

  console.log(`${num}! = ${resultado}`);
  rl.close();
})();
