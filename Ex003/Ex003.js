
// Crio esta const e interface para o Node conseguir scanner o terminal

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
    
    // Transformo as consts em Number para não virar String
    const n1 = Number(await ask("Digite um número: "));
    const n2 = Number(await ask("Digite o segundo número: "));
    
    let soma = n1 + n2;
    
    if(isNaN(n1) || isNaN(n2)){
    console.log("Por favor, digite apenas números validos. ");
    }else{
        console.log(`A soma dos valores ${n1} e ${n2} será: ${soma}`)
    }
    rl.close();
})();
