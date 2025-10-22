const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function ask(question) {
  return new Promise(resolve => rl.question(question, resolve));
}

(async () => {
  console.log("Escolhas possíveis:");
  console.log("1 - Pedra 🪨");
  console.log("2 - Papel 📄");
  console.log("3 - Tesoura ✂️\n");

  const j1 = Number(await ask("Jogador 1, escolha sua jogada: "));
  const j2 = Number(await ask("Jogador 2, escolha sua jogada: "));

  const jogadas = ["", "Pedra", "Papel", "Tesoura"];

  console.log(`\nJogador 1 escolheu: ${jogadas[j1]}`);
  console.log(`Jogador 2 escolheu: ${jogadas[j2]}\n`);

  if (j1 === j2) {
    console.log("Empate! 🤝");
  } else if (
    (j1 === 1 && j2 === 3) ||
    (j1 === 2 && j2 === 1) ||
    (j1 === 3 && j2 === 2)
  ) {
    console.log("🏆 Jogador 1 venceu!");
  } else {
    console.log("🏆 Jogador 2 venceu!");
  }

  rl.close();
})();
