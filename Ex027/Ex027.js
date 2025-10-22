const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function ask(question) {
  return new Promise(resolve => rl.question(question, resolve));
}

(async () => {
  const n1 = Number(await ask("Digite a primeira nota: "));
  const n2 = Number(await ask("Digite a segunda nota: "));

  const media = (n1 + n2) / 2;

  console.log(`\nSua média é: ${media.toFixed(2)}`);

  if (media < 5.0) {
    console.log("Status: Reprovado");
  } else if (media >= 5.0 && media < 7.0) {
    console.log("Status: Recuperação");
  } else {
    console.log("Status: Aprovado");
  }

  rl.close();
})();
