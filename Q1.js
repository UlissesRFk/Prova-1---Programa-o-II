/*
Ulisses Ribeiro Ferreira 580400
1. (1 ponto) Nas listas de exercícios e nas aulas de nossa disciplina você teve
contato com o método (função) “slice()” que extrai uma subarray a partir de um
determinado ponto inicial (chamaremos de “inicio”) até um ponto final
(chamaremos “fim”), sem incluir o valor localizado neste índice. Se colocarmos
um valor negativo como parâmetro para este método, teremos como resultado
uma posição relativa ao parâmetro, decrescida do valor absoluto do parâmetro,
ou seja, se passarmos como parâmetro “-2”, isso equivale à posição final do
Array, menos o valor “2” (“fim - 2”). Vejamos um exemplo:
let arr = [1,2,3,4,5];
let resultado = arr.slice(-2); // inicio = fim-2 e fim=arr.length
console.log(resultado);
> [4,5] //Retornou os valores iniciados na posição 2 (4 - 2) e
terminados em 3 (arr.length)
No exemplo acima, se colocarmos “arr.slice(0,2)”, ele retorna o Array “[1,2]”. Note
que o valor que está no índice “2”, não foi colocado no resultado retornado pela
função.
Se passarmos parâmetros com reais (como “1.5”), ele usa o valor inteiro mais
próximo do valor real (no caso de “1.5”, seria “1”), sendo este valor inteiro menor
que o valor real. Se passarmos como parâmetro um valor diferente Number, ele
retorna um Array vazio “[]”.
Faça uma função Javascript, chamada “minhaSlice(arr,inicio,fim)”, que receba
como parâmetros um arr de valores numéricos (você deve testar se são
numéricos, caso contrário, a função deve retornar null); o valor de início (“inicio”)
Universidade Federal do Ceará
Instituto UFC Virtual
Curso de Sistemas e Mídias Digitais
e de final (“fim”), ambos do tipo Number e inteiros. A função deve se comportar
como a função “slice()” descrita anteriormente, inclusive, testando os valores
diferentes de inteiro, retornando “[]”, para estes casos, e aceitando como
parâmetro os valores inteiros negativos como parâmetro.
Faça um programa que teste essa função criada com valores válidos e inválidos,
mostrando que seu código funciona conforme os requisitos da função
(funcionalidades ou “coisas que se deseja que a função faça”), descritos aqui.
*/

let arr = [1, 2, 3, 4, 5];

function minhaSlice(arr, inicio, fim = arr.length) {
    let resultado = [];
    const tamanho = arr.length;
    for (let i = 0; i < arr.length; i++) {
    if (typeof arr[i] !== "number" || Number.isNaN(arr[i])) {
        return null;
    }
    }

    if (typeof inicio !== "number" || typeof fim !== "number" || !Number.isInteger(inicio) || !Number.isInteger(fim)
    ) {
        return [];
    }

    
    if (inicio < 0) {
        inicio = tamanho + inicio;
    }
    if (fim < 0) {
        fim = tamanho + fim;
    }


    if (inicio < 0) {
        inicio = 0;
    }
    if (fim < 0) {
        fim = 0;
    }

    if (inicio > tamanho) {
        inicio = tamanho;
    }
    if (fim > tamanho){
        fim = tamanho;
    }

    for (let i = inicio; i < fim; i++) {
        resultado.push(arr[i]);
    }

    return resultado;
}

console.log("Teste 1:");
console.log(minhaSlice(arr, 0, 2));


console.log("Teste 2:");
console.log(minhaSlice(arr, -2));


console.log("Teste 3:");
console.log(minhaSlice(arr, 1, 4));


console.log("Teste 4:");
console.log(minhaSlice(arr, -4, -1));


console.log("Teste 5 (parâmetro real):");
console.log(minhaSlice(arr, 1.5, 4));


console.log("Teste 6 (parâmetro real):");
console.log(minhaSlice(arr, 1, 3.7));


console.log("Teste 7 (parâmetro inválido):");
console.log(minhaSlice(arr, "1", 3));


console.log("Teste 8 (array com valor não numérico):");
console.log(minhaSlice([1, 2, "3", 4], 0, 2));


console.log("Teste 9 (array válido):");
console.log(minhaSlice([10, 20, 30, 40], 2));
