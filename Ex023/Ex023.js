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
  const l3 = Number(await ask("Digite o terceiro número: "));

function VerifNum(l1,l2,l3) {
    if(l1 > l2 &&  l1 > l3){
        console.log(`O maior número é: ${l1}`);
    }else if(l2> l1 && l2 > l3){
        console.log(`O maior número é: ${l2}`);
    }else if(l3>l1 && l3>l1){
        console.log(`O maior número é: ${l3}`);
    }else{
        console.log('Os números são iguais');
    }
 
}
VerifNum(l1,l2,l3);  
  rl.close();
})();
