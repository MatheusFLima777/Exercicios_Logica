const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function ask(question) {
  return new Promise((resolve) => rl.question(question, resolve));
}

(async () => {
  let numeros = [];
  let contador = 0;

  while (contador < 5) {
    const num = Number(await ask(`Digite o ${contador + 1}º número: `));
    numeros.push(num);
    contador++;
  }

  console.log("\nNúmeros digitados:");
  console.log(numeros);

  rl.close();
})();
