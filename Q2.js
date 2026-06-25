/*
Ulisses Ribeiro Ferreira 580400
2. (1 ponto) Em nossos exercícios, vimos o método “indexOf()” que recebe como
parâmetro um valor a ser buscado no Array e o índice do Array a partir do qual
deve ser procurado o valor buscado. Caso o segundo parâmetro seja omitido, é
considerado o valor “0” (zero) como o índice inicial do vetor. Caso o valor seja
encontrado no Array, o valor do índice onde ele está é retornado; caso contrário, é
retornado o valor “-1”. Crie uma função em Javascript, chamada
“minhaIndexOf(arr,valor,inicio)” que se comporte conforme o método descrito.
Faça um programa que use esta função e que demonstre que ela se comporta
como deveria, conforme receba parâmetros válidos ou inválidos.
*/
let numeros = [10, 20, 30, 20, 50];

function minhaIndexOf(arr, valor, inicio = 0) {

    if (!Array.isArray(arr)) {
        return -1;
    }

    if (typeof inicio !== "number") {
        return -1;
    }

    for (let i = inicio; i < arr.length; i++) {
        if (arr[i] === valor) {
            return i;
        }
    }

    return -1;
}

console.log(minhaIndexOf(numeros, 20));
console.log(minhaIndexOf(numeros, 20, 2));
console.log(minhaIndexOf(numeros, 50));

console.log(minhaIndexOf(numeros, 100));
console.log(minhaIndexOf("teste", 20));
console.log(minhaIndexOf(numeros, 20, "a"));  