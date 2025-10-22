const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function ask(question) {
  return new Promise((resolve) => rl.question(question, resolve));
}

(async () => {
  let saldo = 500;

  console.log(`Saldo inicial: R$${saldo.toFixed(2)}`);

  while (true) {
    const saque = Number(await ask("Digite o valor do saque: "));

    if (saque <= saldo) {
      saldo -= saque;
      console.log(`Saque realizado com sucesso! Saldo atual: R$${saldo.toFixed(2)}`);
      break;
    } else {
      console.log("Saldo insuficiente! Tente um valor menor.");
    }
  }

  rl.close();
})();
