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

  console.log("Digite 10 números para preencher o vetor:");

  for (let i = 0; i < 10; i++) {
    const num = Number(await ask(`Número ${i + 1}: `));
    vetor.push(num);
  }

  const numeroBusca = Number(await ask("\nDigite o número que deseja buscar: "));

  let encontrado = false;

  for (let i = 0; i < vetor.length; i++) {
    if (vetor[i] === numeroBusca) {
      console.log(`Número encontrado na posição ${i}`);
      encontrado = true;
      break;
    }
  }

  if (!encontrado) {
    console.log("Número não encontrado");
  }

  rl.close();
})();
