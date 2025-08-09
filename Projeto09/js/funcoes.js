function exibirDoWhile() {
    var contador = 0;
    do {
        alert("O valor da variável é " + contador);
        contador++;
       } 
    while (contador < 5);
    alert("Esse alert está fora da estrutura do while e o valor da variável terminou em "
        + contador);
}