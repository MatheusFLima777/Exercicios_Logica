const { log } = require("console");
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function ask(question) {
  return new Promise(resolve => rl.question(question, resolve));
}

(async () => {
    const anoAtual = 2025;
    const anoNasc = Number(await ask("Digite o ano do seu nascimento: "));
    const idade = anoAtual - anoNasc;
  
    console.log(`Você tem ${idade} anos.`);
  
    if (idade < 18) {
      console.log(`Faltam ${18 - idade} ano(s) para o alistamento.`);
      console.log(`Seu alistamento será em ${anoNasc + 18}.`);
    } else if (idade === 18) {
      console.log("Você deve se alistar **imediatamente** neste ano!");
    } else {
      console.log(`Você deveria ter se alistado há ${idade - 18} ano(s).`);
      console.log(`Seu alistamento foi em ${anoNasc + 18}.`);
    }
  
})();
