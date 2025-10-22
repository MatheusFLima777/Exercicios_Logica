const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function ask(question) {
  return new Promise((resolve) => rl.question(question, resolve));
}

(async () => {
  const numeros = [];
  const ArrayInvertido = [];

  console.log("Digite 6 números: ");

  for (let i = 0; i < 6; i++) {
    const valor = await ask(`Número ${i + 1}: `);
    numeros.push(Number(valor));
  }


  for (let i = numeros.length - 1; i >= 0; i--) {
    ArrayInvertido.push(numeros[i]);
  }

  console.log(`A ordem invertida ficará: ${ArrayInvertido}`);

  rl.close();
})();
