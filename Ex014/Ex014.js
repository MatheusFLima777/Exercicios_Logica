const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function ask(question) {
  return new Promise((resolve) => rl.question(question, resolve));
}

(async () => {
  const login = (await ask("Digite seu usuário: ")).trim();
  const senha = (await ask("Digite sua senha: ")).trim();

  function Credenciais(login, senha) {
    const loginDB = "admin";
    const senhaDB = "1234";

    if (loginDB === login && senhaDB === senha) {
      console.log("Login efetuado com sucesso.");
    } else {
      console.log("Falha na autenticação.");
    }
  }

  Credenciais(login, senha);
  rl.close();
})();
