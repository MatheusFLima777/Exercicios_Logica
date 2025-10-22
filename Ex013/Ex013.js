
// Crio esta const e interface para o Node conseguir scannear o terminal

//(Node não possui um leitor de scanner nativo)
const { log } = require("console");
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function ask(question) {
  return new Promise((resolve) => rl.question(question, resolve));
}

(async () => {
    

    const n1 = Number(await ask("Digite sua idade: "));

     

    if(n1 >= 5 && n1<= 7){
        console.log('Sua categoria será a Infantil A');
    } else if(n1 >= 8 && n1<= 11){
        console.log('Sua categoria será a Infantil B');
    }else if(n1 >= 12 && n1<= 13){ 
        console.log('Sua categoria será a Juvenil A');
    }else if(n1 >= 14 && n1<= 17){
        console.log('Sua categoria será a Juvenil B');
    }else if (n1 >= 18){
        console.log('Sua categoria será a Adulta');
    } else{
        console.log('Volta mais tarde neném.');
    }


    rl.close();
})();
