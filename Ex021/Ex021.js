const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function ask(question) {
  return new Promise(resolve => rl.question(question, resolve));
}

(async () => {
  const preco = Number(await ask("Digite o preço do produto: "));
  console.log("Escolha a forma de pagamento:");
  console.log("1 - À vista (10% de desconto)");
  console.log("2 - 2x no cartão (preço normal)");
  console.log("3 - 3x ou mais (20% de juros)");
  const opcao = Number(await ask("Opção: "));

  let valorFinal;

  switch (opcao) {
    case 1:
      valorFinal = preco - preco * 0.10;
      console.log(`Pagamento à vista: R$ ${valorFinal.toFixed(2)}`);
      break;

    case 2:
      valorFinal = preco;
      console.log(`Pagamento em 2x: R$ ${valorFinal.toFixed(2)}`);
      break;

    case 3:
      valorFinal = preco + preco * 0.20;
      console.log(`Pagamento em 3x ou mais: R$ ${valorFinal.toFixed(2)}`);
      break;

    default:
      console.log("Opção inválida!");
  }

  rl.close();
})();
