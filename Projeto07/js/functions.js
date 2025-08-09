function imparPar() {
    var num = parseInt(prompt("Digite um número"));
    var resto = num % 2;
    if (resto == 0) {
        alert("O número é par.");
    }
    else {
        alert("O número é ímpar.");
    }
}