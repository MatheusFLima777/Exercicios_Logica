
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
    

    const n1 = Number(await ask("Digite a primeira nota: "));
    const n2 = Number(await ask("Digite sua segunda nota: "));
    media = (n1 + n2) /2
     

    if(media >= 7){
        console.log('Você é top, foi aprovado!');
    } else {
        console.log('Você tá de touca, foi reprovado!');
    }


    rl.close();
})();
