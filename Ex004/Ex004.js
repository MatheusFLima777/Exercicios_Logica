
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
    const n2 = Number(await ask("Digite a segunda nota: "));
    const n3 = Number(await ask("Digite a terceira nota: "));
    media = (n1 + n2 + n3) /3;

    console.log(`O valor da media será: ${media}`);
    
    rl.close();
})();
