const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function ask(question) {
  return new Promise((resolve) => rl.question(question, resolve));
}

(async () => {
  const vetor = [];
  let soma = 0;

  console.log("Digite 6 números inteiros:");

  for (i = 0; i < 6; i++) {
    const num = Number(await ask(`Número ${i + 1}: `));
    vetor.push(num);
    soma += num;
  }

  console.log("\nVetor informado:", vetor);
  console.log("Soma de todos os elementos:", soma);

  rl.close();
})();
