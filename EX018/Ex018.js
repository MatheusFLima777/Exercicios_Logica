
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
    

    const Dias = Number(await ask("Digite a quantidade de dias: "));
    const Km = Number(await ask("Digite a quantidade de Kms rodados: "));
    
    const ValorDia = 60 * Dias; 
    const valorKm =  Km * 0.15 
    const vlrTotal = valorKm + ValorDia

    console.log(`O valor total será de: ${vlrTotal.toFixed(2)}`);

    rl.close();
})();
