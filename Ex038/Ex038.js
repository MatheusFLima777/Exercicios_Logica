const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function ask(question) {
  return new Promise((resolve) => rl.question(question, resolve));
}

(async () => {
  const nomes = [];

  console.log("Digite 5 nomes:");

  for (let i = 0; i < 5; i++) {
    const nome = await ask(`Nome ${i + 1}: `);
    nomes.push(nome);
  }

  console.log("\nNomes que começam com a letra 'A':");

  for (let i = 0; i < nomes.length; i++) {
    if (nomes[i].charAt(0).toUpperCase() === 'A') {
      console.log(nomes[i]);
    }
  }

  rl.close();
})();
