const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function ask(question) {
  return new Promise((resolve) => rl.question(question, resolve));
}

(async () => {
  const notas = [];
  let soma = 0;

  for (let i = 0; i < 6; i++) {
    const valor = await ask(`Digite a nota ${i + 1}: `);
    const nota = Number(valor);
    notas.push(nota);
    soma += nota;
  }

  const media = soma / notas.length;
  console.log(`\nMédia da turma: ${media.toFixed(2)}`);

  console.log("Notas acima da média:");
  for (let i = 0; i < notas.length; i++) {
    if (notas[i] > media) {
      console.log(notas[i]);
    }
  }

  rl.close();
})();
