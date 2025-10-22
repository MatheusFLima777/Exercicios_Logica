const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function ask(question) {
  return new Promise((resolve) => rl.question(question, resolve));
}

(async () => {
  const dividendo = Number(await ask("Digite o dividendo: "));
  const divisor = Number(await ask("Digite o divisor: "));

  if (divisor === 0) {
    console.log("Erro: divisão por zero não é permitida!");
    rl.close();
    return;
  }

  let quociente = 0;
  let resto = dividendo;

  while (resto >= divisor) {
    resto -= divisor;
    quociente++;
  }

  console.log(`Resultado da divisão inteira: ${quociente}`);
  console.log(`Resto da divisão: ${resto}`);

  rl.close();
})();
