const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function ask(question) {
  return new Promise((resolve) => rl.question(question, resolve));
}

(async () => {
    const num = await ask(`Digite o número que você quer receber o dobro: `);

function dobro(num) {

    num * 2    
}
dobro(num);
  rl.close();
})();
