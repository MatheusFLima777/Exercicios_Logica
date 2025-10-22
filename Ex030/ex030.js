const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function ask(question) {
  return new Promise(resolve => rl.question(question, resolve));
}

(async () => {
  const valorCasa = Number(await ask("Digite o valor da casa: R$ "));
  const salario = Number(await ask("Digite o salário do comprador: R$ "));
  const anos = Number(await ask("Em quantos anos pretende pagar: "));

  const meses = anos * 12;
  const prestacao = valorCasa / meses;
  const limite = salario * 0.3;

  console.log(`\nValor da casa: R$ ${valorCasa.toFixed(2)}`);
  console.log(`Prazo: ${anos} anos (${meses} meses)`);
  console.log(`Prestação mensal: R$ ${prestacao.toFixed(2)}`);
  console.log(`30% do salário: R$ ${limite.toFixed(2)}\n`);

  if (prestacao <= limite) {
    console.log("✅ Empréstimo aprovado!");
  } else {
    console.log("❌ Empréstimo negado — a prestação excede 30% do salário.");
  }

  rl.close();
})();
