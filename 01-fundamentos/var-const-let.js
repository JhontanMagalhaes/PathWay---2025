/**
 * Conceitos: var, let e const no JS
 *
 * 1. var
 *    - Escopo de função ou escopo global.
 *    - Pode ser redeclarada e atualizada.
 *    - É içada (declarações são movidas para o topo do escopo).
 *
 * 2. let
 *    - Escopo de bloco.
 *    - Pode ser atualizada, mas não redeclarada no mesmo escopo.
 *    - Pode ser
 *    - Não é içada da mesma forma que var (zona morta temporal).
 *
 * 3. const
 *    - Escopo de bloco.
 *    - Não pode ser atualizada nem redeclarada.
 *    - Deve ser inicializada na declaração.
 *    - Para objetos/arrays, a referência não pode mudar, mas as propriedades/elementos podem ser modificados.
 */

// Exemplo de uso:

// var
var x = 1;
// em escopos diferentes a referencia da variavel permanece am mesma!
if (true) {
  var x = 2; // mesma variável!
}
console.log(x); // 2

// let
let y = 1;

if (true) {
  let y = 2;
  console.log(y); // 2
}
console.log("fora do if", y); // 1

// const
const z = 1;
// z = 2; // O valor nao pode ser Reatribuido mesmo

const obj = { a: 1 };
obj.a = 2; // Permitido: a propriedade pode mudar
console.log(obj.a);
// obj = {}; // Erro: Atribuição a uma variável constante
