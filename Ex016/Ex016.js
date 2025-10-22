const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function ask(question) {
  return new Promise((resolve) => rl.question(question, resolve));
}

(async () => {
  const calc = Number(await ask("Digite o valor do seu produto: "));
  const percent = Number(await ask("Digite a porcentagem do desconto (apenas número): "));

  function calcDesconto(valor, percentual) {
    return valor - (valor * (percentual / 100));
  }

  const valorFinal = calcDesconto(calc, percent);

  console.log(`O valor com desconto será: R$ ${valorFinal.toFixed(2)}`);
  rl.close();
})();
