
// Crio esta const e interface para o Node conseguir scannear o terminal

//(Node não possui um leitor de scanner nativo)
const { log } = require("console");
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function ask(question) {
  return new Promise((resolve) => rl.question(question, resolve));
}

(async () => {
    

    const altura = Number(await ask("Digite sua altura: "));
    const peso = Number(await ask("Digite seu peso: "));
    const imc = peso/(altura * altura);

    console.log(`Seu IMC atual é de: ${imc.toFixed(2)}`);

    rl.close();
})();
