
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
    

    const n1 = Number(await ask("Digite sua idade: "));
     

    if(n1 >=18 ){
        console.log('Você é maior de idade :)');
    } else {
        console.log('Você é menor de idade :(');
    }


    rl.close();
})();
