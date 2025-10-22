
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
    let  ant =  Number(n1 - 1);
    let  suc = Number(n1 + 1);


    console.log(`O número informado é:  ${n1}, O antecessor: , ${ant}`);
    console.log(`Seu sucessor é:  ${suc}`);
    rl.close();
})();
