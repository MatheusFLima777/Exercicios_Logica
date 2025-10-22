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

  console.log("Digite as notas dos 5 alunos: ");

  for (let i = 0; i < 5; i++) {
    const nota = Number(await ask(`Nota do aluno ${i + 1}: `));
    notas.push(nota);
    soma += nota;
  }

  const media = soma / notas.length;

  console.log(`\nA média da turma é: ${media.toFixed(2)}`);

  rl.close();
})();
