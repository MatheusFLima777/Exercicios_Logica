const { log } = require("console");
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function ask(question) {
  return new Promise(resolve => rl.question(question, resolve));
}

(async () => {
  const l1 = Number(await ask("Digite o primeiro número: "));
  const l2 = Number(await ask("Digite o segundo número: "));


  function VerifNum(l1, l2) {
    if (l1 > l2) {
      console.log(`Os números em ordem crescente são: ${l2}, ${l1}`);
    } else if (l2 > l1) {
      console.log(`Os números em ordem crescente são: ${l1}, ${l2}`);
    } else {
      console.log('Os números são iguais');
    }
  }
  
VerifNum(l1,l2);  
  rl.close();
})();
