const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function ask(question) {
  return new Promise((resolve) => rl.question(question, resolve));
}

(async () => {
  let nomes = [];

  while (true) {
    const nome = await ask("Digite um nome (ou 'fim' para encerrar): ");

    if (nome.toLowerCase() === "fim") {
      break;
    }

    nomes.push(nome);
  }

  if (nomes.length > 0) {
    console.log("\nNomes digitados:");
    console.log(nomes);
  } else {
    console.log("\nNenhum nome foi digitado.");
  }

  rl.close();
})();
