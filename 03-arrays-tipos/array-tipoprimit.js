/**
 * Tipos primitivos JS
 */
const numero = 12; // Number
const texto = "Olá mundo"; // String
const booleano = true; // Boolean
const indefinido = undefined; // Undefined
const nulo = null; // Null
const simbolo = Symbol("id"); // Symbol
const bigInt = 9007199254740991n; // BigInt
//typeOf verifcador de tipo
console.log(typeof texto);

console.log(numero, texto, booleano, indefinido, nulo, simbolo, bigInt);
console.log(frutas);

const frutas = ["maçã", "banana", "laranja", "kiwi"];

console.log("Valores:", values);
console.log("Frutas:", frutas);

// =======================================
// Métodos de Iteração e Transformação
// =======================================

// .map() — Cria novo array com base em transformação

const dobrados = values.map((v) => v * 2);
console.log("Map (dobrados):", dobrados);

// .filter() — Filtra os elementos que passam na condição
const maioresQueCinco = values.filter((v) => v > 5);
console.log("Filter (maiores que 5):", maioresQueCinco);

// .reduce() — Reduz o array a um único valor
const values = [1, 5, 8, 2, 9];
const newValeus = values.reduce((acc, curr) => {
  acc.push(curr * 2);

  return acc;
}, []);
console.log("🚀 ~ newValeus:", newValeus); // [1,5,8,2,9]
// rever

// .forEach() — Executa algo para cada item (sem retorno)
console.log("ForEach:");
values.forEach((v) => console.log("  Valor:", v));

// =======================================
// Métodos de Verificação
// =======================================

// .every() — Todos os elementos passam na condição?
const todosPositivos = values.every((v) => v > 0);
console.log("Every (todos >  0):", todosPositivos);

// .some() — Algum elemento passa na condição?
const algumMaiorQue10 = values.some((v) => v > 10);
console.log("Some (algum > 10):", algumMaiorQue10);

// .includes() — Contém o valor?
const temTres = values.includes(3);
console.log("Includes (contém 3?):", temTres);

// =======================================
// Métodos de Organização
// =======================================

// .join() — Junta os elementos em string
const frutasComoString = frutas.join(", ");
console.log("Join (frutas):", frutasComoString);

// .sort() — Ordena os elementos
const ordenado = [...values].sort((a, b) => a - b);
console.log("Sort (ordenado):", ordenado);

// .reverse() — Inverte a ordem
const invertido = [...values].reverse();
console.log("Reverse:", invertido);

// =======================================
// Métodos de Modificação
// =======================================

// .push() — Adiciona no final
values.push(100);
console.log("Push (adiciona 100):", values);

// .pop() — Remove do final
values.pop();
console.log("Pop (remove último):", values);

// .unshift() — Adiciona no início
values.unshift(0);
console.log("Unshift (adiciona 0 no início):", values);

// .shift() — Remove do início
values.shift();
console.log("Shift (remove primeiro):", values);

// =======================================
// .find() e .findIndex()
// =======================================

// .find() — Retorna o primeiro que satisfaz a condição
const primeiroMaiorQueCinco = values.find((v) => v > 5);
console.log("Find (primeiro > 5):", primeiroMaiorQueCinco);

// .findIndex() — Retorna o índice do primeiro que satisfaz
const indiceMaiorQueCinco = values.findIndex((v) => v > 5);
console.log("FindIndex (índice do primeiro > 5):", indiceMaiorQueCinco);

// =======================================
// .slice() e .splice()
// =======================================

// .slice() — Corta pedaço (não altera o original)
const parte = values.slice(1, 3); // do índice 1 até antes do 3
console.log("Slice (valores[1..3]):", parte);

// .splice() — Remove/insere (altera original)
const valoresAlterados = [...values]; // copia para não alterar original
valoresAlterados.splice(2, 1, 999); // no índice 2, remove 1 item, adiciona 999
console.log("Splice (índice 2, troca por 999):", valoresAlterados);
