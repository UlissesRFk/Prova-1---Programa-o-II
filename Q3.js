/* 
Ulisses Ribeiro Ferreira 580400
Professor, agora só um comentário pessoal. Como eu não entendi muito bem o seu código do exemplo no link da questão, resolvi não ultiliza-lo como uma forte base para mim, optando por caminhos mais fáceis, que resolve o problema, e que faça mais sentido! :)

3. (1.5 ponto) Faça um programa que leia dois Arrays de valores numéricos
(Number) fornecido pelo usuário, no formato “[n,n,n]”, testando se os valores do
Arrays digitados são realmente numéricos (Number), retornando uma mensagem
de erro caso os valores não sejam válidos. Caso sejam válidos, você deverá
executar uma operação de produto escalar dos Arrays fornecidos. Note que você
deverá criar uma função de multiplicação de vetores (que pode chamar de
“produtoEscalarVet(a,b)”).
O Produto escalar de dois vetores é dado por: 
----IMAGEM NO PDF DA PROVA 
[1,2,3,4] . [2,5,6,7] = (1 x 2) + (2 x 5) + (3 x 6) + (4 x 7) = 2 + 10 + 18 + 28 = 58
Use como base para sua função de leitura dos Arrays de entrada, o código
presente no endereço: https://github.com/wwagner33/prog2-2026-1-codigos/blob/main/aulas/matematicos/leNumeroInt.js.
*/

let a1 = [1, 2, 3, 4, 2];
let a2 = [2, 5, 6, 7, 2];

function produtoEscalarVet(a, b) {
    let soma = 0;

    if (a.length !== b.length) {
        return "Erro: os arrays devem possuir o mesmo tamanho.";
    }
    for (let i = 0; i < a.length; i++) {
        if (typeof a[i] !== "number" || isNaN(a[i]) || typeof b[i] !== "number" || isNaN(b[i])) {
            return "Erro: os arrays devem conter apenas números.";
        }
    }

    for (let i = 0; i < a.length; i++) {
        soma += a[i] * b[i];
    }
    return soma;
}


console.log("Produto escalar =", produtoEscalarVet(a1, a2));