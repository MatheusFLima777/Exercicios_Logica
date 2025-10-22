const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function ask(question) {
  return new Promise((resolve) => rl.question(question, resolve));
}

(async () => {
  const base = Number(await ask("Digite a base: "));
  const expoente = Number(await ask("Digite o expoente: "));

  let resultado = 1;
  let contador = 0;

  while (contador < expoente) {
    resultado *= base;
    contador++;
  }

  console.log(`${base} elevado a ${expoente} = ${resultado}`);
  rl.close();
})();
