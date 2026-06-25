/* 
Ulisses Ribeiro Ferreira 580400
4. (2 pontos) Faça um programa que leia duas matrizes numéricas de entrada e
realize o dot product delas, testando se possuem, realmente, valores numéricos.
Para entendermos melhor como funciona o produto de matrizes, vejamos o texto
a seguir.
----IMAGEM NO PDF DA PROVA 
Mostre que seu programa funciona para valores de matrizes válidos e inválidos.
Lembre de fazer uma função que leia do usuário os valores das matrizes.
*/

let m1 = [
    [1, 2],
    [3, 4]
];

let m2 = [
    [5, 6],
    [7, 8]
];

function produtoMatrizes(matriz1, matriz2) {

    if (matriz1[0].length !== matriz2.length) {
        return "Erro: matrizes incompatíveis para multiplicação.";
    }

    for (let i = 0; i < matriz1.length; i++) {
        for (let j = 0; j < matriz2[i].length; j++) {
            if (typeof matriz1[i][j] !== "number" || isNaN(matriz1[i][j])) {
                return "Erro: existem valores não numéricos na primeira matriz.";
            }
        }
    }

    for (let i = 0; i < matriz2.length; i++) {
        for (let j = 0; j < matriz2[i].length; j++) {
            if (typeof matriz2[i][j] !== "number" || isNaN(matriz2[i][j])) {
                return "Erro: existem valores não numéricos na segunda matriz.";
            }
        }
    }

    let resultado = [];

    for (let i = 0; i < matriz1.length; i++) {
        resultado[i] = [];
        for (let j = 0; j < matriz2[0].length; j++) {
            let soma = 0;

            for (let k = 0; k < matriz2.length; k++) {
                soma += matriz1[i][k] * matriz2[k][j];
            }

            resultado[i][j] = soma;
        }
    }

    return resultado;
}

console.log(produtoMatrizes(m1, m2));