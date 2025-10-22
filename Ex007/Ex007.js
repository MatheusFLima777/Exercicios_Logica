
// Crio esta const e interface para o Node conseguir scannear o terminal

//(Node não possui um leitor de scanner nativo)
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function ask(question) {
  return new Promise((resolve) => rl.question(question, resolve));
}

(async () => {
    

    const n1 = Number(await ask("Digite o valor que você deseja converter em dólar: "));
    valorFinal = n1 / 5

    console.log(`O valor em Dólar será: ${valorFinal}`);
    
    rl.close();
})();
