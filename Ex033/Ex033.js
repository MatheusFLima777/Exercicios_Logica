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

  console.log("Digite 8 números inteiros:");

  for (let i = 0; i < 8; i++) {
    const num = Number(await ask(`Número ${i + 1}: `));
    vetor.push(num);
  }

  // Filtra apenas os números pares
  const pares = vetor.filter((num) => num % 2 === 0);

  console.log("\nNúmeros pares:");
  pares.forEach((num) => console.log(num));

  rl.close();
})();
