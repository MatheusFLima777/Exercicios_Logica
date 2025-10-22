const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function ask(question) {
  return new Promise((resolve) => rl.question(question, resolve));
}

(async () => {
  const vetorA = [];
  const vetorB = [];
  let iguais = 0;

  console.log("Digite 5 números para o vetor A:");
  for (let i = 0; i < 5; i++) {
    const valor = await ask(`A[${i}]: `);
    vetorA.push(Number(valor));
  }

  console.log("\nDigite 5 números para o vetor B:");
  for (let i = 0; i < 5; i++) {
    const valor = await ask(`B[${i}]: `);
    vetorB.push(Number(valor));
  }

  for (let i = 0; i < 5; i++) {
    if (vetorA[i] === vetorB[i]) {
      iguais++;
    }
  }

  console.log(`\nVetor A: ${vetorA}`);
  console.log(`Vetor B: ${vetorB}`);
  console.log(`Quantidade de posições iguais: ${iguais}`);

  rl.close();
})();
