/**
 * Introdução a Funções em JavaScript
 *
 * Funções são blocos de código reutilizáveis que executam uma tarefa específica.
 * Em JS, existem três formas principais de declarar funções:
 * 1. Declaração de função (Function Declaration)
 * 2. Expressão de função (Function Expression)
 * 3. Arrow Function (ES6+)
 */

// =======================================
// 1. Declaração de Função (Function Declaration)
// =======================================
// - Sofre hoisting (pode ser chamada antes da declaração)
// - Sintaxe tradicional com a palavra-chave "function"

function saudacao(nome) {
  return `Olá, ${nome}!`;
}

console.log(saudacao("Maria")); // "Olá, Maria!"

// Hoisting em ação - chamando antes de declarar
console.log(soma(5, 3)); // 8

function soma(a, b) {
  return a + b;
}

// =======================================
// 2. Expressão de Função (Function Expression)
// =======================================
// - Não sofre hoisting (só pode ser chamada após a declaração)
// - A função é atribuída a uma variável
// - Pode ser anônima ou nomeada

// Função anônima atribuída a variável
const subtracao = function (a, b) {
  return a - b;
};

console.log(subtracao(10, 4)); // 6

// Função nomeada em expressão (útil para recursão e debugging)
const fatorial = function calcFatorial(n) {
  if (n <= 1) return 1;
  return n * calcFatorial(n - 1);
};

console.log(fatorial(5)); // 120

// =======================================
// 3. Arrow Function (ES6+)
// =======================================
// - Sintaxe mais curta e moderna
// - NÃO possui seu próprio "this" (herda do contexto léxico)
// - NÃO sofre hoisting
// - Ideal para callbacks e funções curtas

// Sintaxe completa
const multiplicacao = (a, b) => {
  return a * b;
};

console.log(multiplicacao(4, 5)); // 20

// Sintaxe reduzida (return implícito para uma expressão)
const divisao = (a, b) => a / b;

console.log(divisao(20, 4)); // 5

// Com um único parâmetro (parênteses opcionais)
const dobrar = (n) => n * 2;

console.log(dobrar(7)); // 14

// Sem parâmetros
const dizerOi = () => "Oi!";

console.log(dizerOi()); // "Oi!"

// Retornando objeto literal (precisa de parênteses)
const criarPessoa = (nome, idade) => ({ nome, idade });

console.log(criarPessoa("João", 25)); // { nome: 'João', idade: 25 }

// =======================================
// Diferenças Práticas
// =======================================

console.log("\n--- Comparando as três formas ---");

// Mesmo resultado, sintaxes diferentes
function quadradoDeclaracao(x) {
  return x * x;
}

const quadradoExpressao = function (x) {
  return x * x;
};

const quadradoArrow = (x) => x * x;

console.log("Declaração:", quadradoDeclaracao(4)); // 16
console.log("Expressão:", quadradoExpressao(4)); // 16
console.log("Arrow:", quadradoArrow(4)); // 16

// =======================================
// Arrow Functions em Callbacks (uso comum)
// =======================================

const numeros = [1, 2, 3, 4, 5];

// Forma tradicional
const dobradosTradicional = numeros.map(function (n) {
  return n * 2;
});

// Com arrow function (mais limpo)
const dobradosArrow = numeros.map((n) => n * 2);

console.log("Tradicional:", dobradosTradicional); // [2, 4, 6, 8, 10]
console.log("Arrow:", dobradosArrow); // [2, 4, 6, 8, 10]

// =======================================
// Funções como Cidadãs de Primeira Classe
// =======================================
// Em JS, funções podem ser:
// - Atribuídas a variáveis
// - Passadas como argumentos
// - Retornadas de outras funções

const operacoes = {
  somar: (a, b) => a + b,
  subtrair: (a, b) => a - b,
  multiplicar: (a, b) => a * b,
};

console.log(operacoes.somar(2, 3)); // 5
console.log(operacoes.multiplicar(4, 5)); // 20

// Função que retorna outra função
function criarMultiplicador(fator) {
  return (numero) => numero * fator;
}

const triplicar = criarMultiplicador(3);
console.log(triplicar(10)); // 30
