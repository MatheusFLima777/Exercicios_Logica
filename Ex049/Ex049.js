const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function ask(question) {
  return new Promise((resolve) => rl.question(question, resolve));
}

(async () => {
  let resposta = 0;
  let respostaEsperada = 'S';


  while (true) {
    const resposta = await ask("Você gosta de programação? (S/N)");
    

    if (resposta === respostaEsperada) {
      break;
    }
  }
  console.log('Opa que bom meu nobre!');
  rl.close();
})();
