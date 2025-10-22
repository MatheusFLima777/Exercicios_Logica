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
  let soma = 0;

  for (let i = 0; i < 6; i++) {
    const valor = await ask(`Digite o número ${i + 1}: `);
    numeros.push(Number(valor));
  }


  for (let i = 0; i < numeros.length; i++) {
    if (i % 2 === 0) {
      soma += numeros[i];
    }
  }

  console.log(`A soma dos números nas posições pares é: ${soma}`);

  rl.close();
})();
