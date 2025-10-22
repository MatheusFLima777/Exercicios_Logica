const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function ask(question) {
  return new Promise(resolve => rl.question(question, resolve));
}

(async () => {
    const tamanho = Number(await ask("Quantos elementos o vetor terá? "));
    const vetor = [];
  
    for (i = 0; i < tamanho; i++) {
      const valor = Number(await ask(`Digite o valor ${i + 1}: `));
      vetor.push(valor);
    }
  
    console.log("Vetor final:", vetor);
  rl.close();
})();
