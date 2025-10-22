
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
    

    const n1 = Number(await ask("Digite o valor do salario: "));
    valorFinal = n1 + (n1 * 0.15);

    console.log(`O valor da media será: ${valorFinal}`);
    
    rl.close();
})();
