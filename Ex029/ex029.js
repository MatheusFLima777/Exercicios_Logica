const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function ask(question) {
  return new Promise(resolve => rl.question(question, resolve));
}

(async () => {
  const distancia = Number(await ask("Digite a distância da viagem em Km: "));

  let preco;

  if (distancia <= 200) {
    preco = distancia * 0.5;
  } else {
    preco = distancia * 0.45;
  }

  console.log(`\nA passagem para ${distancia} Km custa R$ ${preco.toFixed(2)}`);

  rl.close();
})();
