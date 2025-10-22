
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
    

    const n1 = Number(await ask("Digite sua idade: "));

     

    if(n1 < 16){
        console.log('Não Votante');
    } else if(n1 >= 16 && n1 < 18){
        console.log('Voto opcional');
    } else{
        console.log('Voto obrigatório');
    }


    rl.close();
})();
