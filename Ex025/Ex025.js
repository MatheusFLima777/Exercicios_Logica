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
  const ano = Number(await ask("Digite o ano: "));

  // A função verifica se é atinge os requisitos
  function ehBissexto(ano) {
   return(ano % 4 === 0 && ano % 100 !== 0) || (ano % 400 === 0);
  }

  //Se atender o return, printa True senão, printa false
  console.log(ehBissexto(ano));  
  rl.close();
})();
