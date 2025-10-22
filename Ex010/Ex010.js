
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
    const n2 = Number(await ask("Digite outro número: "));

    if(n1 > n2 ){
        console.log(`O primeiro número digitado foi: ${n1}, ele é maior que o segundo número ${n2}`);
    }else if(n1 == n2){
        console.log(`O primeiro número digitado foi: ${n1}, ele é igual ao segundo número ${n2}`);
    } 
    else {
        console.log(`O primeiro número digitado foi: ${n1}, ele é menor que o segundo numero ${n2}`);;
    }


    rl.close();
})();
