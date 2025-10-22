const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function ask(question) {
  return new Promise(resolve => rl.question(question, resolve));
}

(async () => {
  const l1 = Number(await ask("Digite o tamanho do primeiro lado: "));
  const l2 = Number(await ask("Digite o tamanho do segundo lado: "));
  const l3 = Number(await ask("Digite o tamanho do terceiro lado: "));

function VerificaTringulo(l1,l2,l3) {
    if(l1 + l2 > l3){
        console.log(`A soma dos lados ${l1} e ${l2} podem formar um triângulo: `);
    }else{
        console.log(`A soma dos lados não podem formar um triângulo :(`);
    }
 
}
VerificaTringulo(l1,l2,l3);  
  rl.close();
})();
