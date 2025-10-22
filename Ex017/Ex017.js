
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
    

    const Celsius = Number(await ask("Digite a temperatura em Celsius: "));
    
    const Fahrenheit = Celsius * 1.8 + 32 

    console.log(`A temperatura em Fahrenheit é: ${Fahrenheit}ºF`);

    rl.close();
})();
