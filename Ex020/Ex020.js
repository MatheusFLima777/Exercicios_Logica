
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

   

    if (imc < 18.5){
    console.log(`Seu IMC atual é de: ${imc.toFixed(2)}`);
    console.log('Classificação: Abaixo do peso');
    } else if (imc >= 18.5 && imc <= 24.9){
        console.log(`Seu IMC atual é de: ${imc.toFixed(2)}`);
        console.log('Classificação: Peso normal');
        }else if (imc >= 25 && imc <= 29.9){
            console.log(`Seu IMC atual é de: ${imc.toFixed(2)}`);
            console.log('Classificação: Sobrepeso');
        }else{
            console.log(`Seu IMC atual é de: ${imc.toFixed(2)}`);
            console.log('Classificação: Obesidade');
        }

    rl.close();
})();
