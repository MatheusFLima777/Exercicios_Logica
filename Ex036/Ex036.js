const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function ask(question) {
  return new Promise((resolve) => rl.question(question, resolve));
}

(async () => {
  const numeros = [];
  let contImpares = 0;

  console.log("Digite 10 números inteiros:");

  for (let i = 0; i < 10; i++) {
    const num = Number(await ask(`Número ${i + 1}: `));
    numeros.push(num);

    if (num % 2 !== 0) { // verifica se é ímpar
      contImpares++;
    }
  }

  console.log(`\nQuantidade de números ímpares: ${contImpares}`);

  rl.close();
})();
