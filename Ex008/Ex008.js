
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
    

    const n1 = Number(await ask("Digite um número: "));
    valorFinal = n1 %2

    if(valorFinal != 0 ){
        console.log('O número é impar!');
    } else {
        console.log('O número é par');
    }


    rl.close();
})();
