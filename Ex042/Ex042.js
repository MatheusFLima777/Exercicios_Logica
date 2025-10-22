const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function ask(question) {
  return new Promise((resolve) => rl.question(question, resolve));
}

(async () => {
  const palavras = [];
  const curtas = []; 

  for (let i = 0; i < 5; i++) {
    const valor = await ask(`Digite a palavra ${i + 1}: `);
    palavras.push(valor);
  }

  // percorre e filtra as palavras curtas
  for (let i = 0; i < palavras.length; i++) {
    if (palavras[i].length <= 5) {
      curtas.push(palavras[i]);
    }
  }

  console.log(`\nAs palavras com 5 ou menos caracteres são: ${curtas.join(", ")}`);

  rl.close();
})();
