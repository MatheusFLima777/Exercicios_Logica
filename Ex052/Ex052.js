const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function ask(question) {
  return new Promise((resolve) => rl.question(question, resolve));
}

(async () => {
  let soma = 0;
  let contador = 0;

  while (true) {
    const nota = Number(await ask("Digite a nota do aluno (ou um valor negativo para sair): "));

    if (nota < 0) {
      break;
    }

    soma += nota;
    contador++;
  }

  if (contador > 0) {
    const media = soma / contador;
    console.log(`\nA média da turma é: ${media.toFixed(2)}`);
  } else {
    console.log("\nNenhuma nota válida foi digitada.");
  }

  rl.close();
})();
