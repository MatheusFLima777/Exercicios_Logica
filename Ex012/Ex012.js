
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

     

    if(n1 > 0){
        console.log('Este número é positivo');
    } else if(n1 == 0){
        console.log('Este é o zero :)');
    }else{
        console.log('Este número é negativo: ');
    }


    rl.close();
})();
