/* 
Ulisses Ribeiro Ferreira 580400
5. (2 pontos) Em projetos de Autoração Multimídia e desenvolvimento web, é
comum criarmos ferramentas de busca que destacam visualmente termos
específicos para o usuário. Pensando nisso, escreva uma função em JavaScript
que receba dois parâmetros: um texto base (string) e uma substring de busca
(string).
A função deve localizar todas as ocorrências exatas da substring dentro do texto
(a busca deve ser sensível a letras maiúsculas e minúsculas, ou seja,
case-sensitive) e adicionar as tags HTML “<mark>” e “</mark>” imediatamente
antes e depois de cada ocorrência encontrada.
Após a formatação, a função deve retornar à nova string resultante.
Além do comportamento padrão, sua função deve tratar as seguintes exceções:
a) Busca sem Resultados: Caso nenhuma ocorrência da substring seja
encontrada no texto, a função deve retornar o valor primitivo “null”.
b) Validação de Tipos: Verifique se os dois parâmetros passados são
estritamente do tipo string. Caso algum dos parâmetros seja de outro tipo
de dado (como número, objeto ou indefinido), a função deve interromper a
execução e retornar o valor numérico “-1”.
Após implementar a função, construa um programa de testes chamando a função
criada com diferentes argumentos. Seu programa deve exibir no console os
resultados para comprovar o funcionamento correto nos seguintes cenários
obrigatórios:
● Parâmetros válidos onde o termo aparece múltiplas vezes no texto;
● Parâmetros válidos onde o termo não existe no texto;
● Parâmetros inválidos (onde pelo menos um dos valores enviados não é
uma string).
Exemplo de como ficaria o programa de testes:
function destacarTermo(texto, termo) { …}
const resultado = destacarTermo("A prototipagem é essencial.", "prototipagem");
console.log("Teste 1 (Ocorrência única):", resultado);
>> Teste 1 (Ocorrência única): A <mark>prototipagem</mark> é essencial.
*/

function destacarTermo(texto, termo) {

    if (typeof texto !== "string" || typeof termo !== "string") {
        return -1;
    }

    if (texto.indexOf(termo) === -1) {
        return null;
    }

    return texto.replaceAll(
        termo,
        "<mark>" + termo + "</mark>"
    );
}


console.log("Teste 1:",destacarTermo("JavaScript é legal. Eu gosto de JavaScript.","JavaScript"));

console.log("Teste 2:",destacarTermo("JavaScript é legal.","Python"));

console.log("Teste 3:",destacarTermo(123,"JavaScript"));