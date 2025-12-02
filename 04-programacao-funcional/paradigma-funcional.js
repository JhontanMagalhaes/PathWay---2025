/**
 * Paradigma Funcional
 *
 * - Funções como first-class citizens
 * - Imutabilidade
 * - Funções puras
 * - Composição
 */

const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// Imperativo vs Declarativo
function somaParesImperativo(arr) {
  let soma = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) soma += arr[i];
  }
  return soma;
}

const somaParesDeclarativo = (arr) =>
  arr.filter((n) => n % 2 === 0).reduce((acc, n) => acc + n, 0);

// Funções como valores
const dobrar = (x) => x * 2;
const aplicar = (fn, valor) => fn(valor);
const criarMultiplicador = (fator) => (numero) => numero * fator;

const quintuplicar = criarMultiplicador(5);
console.log(quintuplicar(4)); // 20

// Imutabilidade
function adicionarItemImutavel(arr, item) {
  return [...arr, item];
}

const original = [1, 2, 3];
const novo = adicionarItemImutavel(original, 4);
console.log(original); // [1, 2, 3]
console.log(novo); // [1, 2, 3, 4]

// Transformações sem mutação
const usuarios = [
  { nome: "Ana", pontos: 100 },
  { nome: "Bruno", pontos: 200 },
];

const dobrarPontos = (users) =>
  users.map((u) => ({ ...u, pontos: u.pontos * 2 }));
console.log(dobrarPontos(usuarios));
console.log(usuarios[0].pontos); // 100 (original intacto)

// Funções predicado
const maiorQue = (limite) => (valor) => valor > limite;
const entre = (min, max) => (valor) => valor >= min && valor <= max;

const valores = [5, 12, 8, 130, 44];
console.log(valores.filter(maiorQue(10)));
console.log(valores.filter(entre(10, 50)));

// Combinando predicados
const e =
  (...preds) =>
  (valor) =>
    preds.every((p) => p(valor));
const ou =
  (...preds) =>
  (valor) =>
    preds.some((p) => p(valor));

// Utilitários funcionais
const prop = (chave) => (obj) => obj[chave];
const propEq = (chave, valor) => (obj) => obj[chave] === valor;

const produtos = [
  { nome: "Notebook", categoria: "Tech", preco: 3000 },
  { nome: "Mouse", categoria: "Tech", preco: 100 },
];

const produtosTech = produtos.filter(propEq("categoria", "Tech"));
const nomes = produtos.map(prop("nome"));

// Agrupamento
const agruparPor = (propriedade) => (array) =>
  array.reduce(
    (grupos, item) => ({
      ...grupos,
      [item[propriedade]]: [...(grupos[item[propriedade]] || []), item],
    }),
    {}
  );
