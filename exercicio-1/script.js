let mensagem = "";

let número = Number(prompt("Insira um número"))

for (let contador =1; contador <= número; contador++) {

mensagem = `${mensagem} ${contador}`;
}

alert (mensagem);