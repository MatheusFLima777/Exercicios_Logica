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

  console.log("Digite 7 números inteiros:");

  for (let i = 0; i < 7; i++) {
    const num = Number(await ask(`Número ${i + 1}: `));
    vetor.push(num);
  }

  // Encontrar o maior número
  let maior = vetor[0];
  for (let i = 1; i < vetor.length; i++) {
    if (vetor[i] > maior) {
      maior = vetor[i];
    }
  }

  console.log(`\nO maior número no vetor é: ${maior}`);

  rl.close();
})();
