let mensagem = "";
let numero = Number(prompt("Digite um número para ver a tabuada:")); 

for (let contador = 1; contador <= 10; contador++) {
    let tabuada = numero * contador;
    mensagem = ` ${mensagem} ${tabuada}`

}
alert (mensagem)