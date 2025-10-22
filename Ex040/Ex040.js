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
    let aprovados = 0;
  
    for (let i = 0; i < 6; i++) {
      const valor = await ask(`Nota do aluno ${i + 1}: `);
      const nota = Number(valor);
      notas.push(nota);
  
      if (nota >= 7.0) {
        console.log("Aprovado");
        aprovados++;
      } else {
        console.log("Reprovado");
      }
    }
  
    console.log(`\nQuantidade de alunos aprovados: ${aprovados}`);
    console.log(`Total de alunos: ${notas.length}`);

  rl.close();
})();
