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

  for (let i = 0; i < 8; i++) {
    const valor = await ask(`Digite o número ${i + 1}: `);
    numeros.push(Number(valor));
  }

  console.log("\nVetor original:", numeros);

  for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] < 0) {
      numeros[i] = 0;
    }
  }

  console.log("Vetor modificado:", numeros);

  rl.close();
})();
