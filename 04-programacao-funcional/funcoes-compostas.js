/**
 * Composição de Funções
 *
 * compose: executa da DIREITA para ESQUERDA
 * pipe: executa da ESQUERDA para DIREITA
 */

// Funções base
const dobrar = (x) => x * 2;
const incrementar = (x) => x + 1;
const quadrado = (x) => x * x;

// Composição manual
const resultado = quadrado(dobrar(incrementar(5))); // 144

// compose
const compose =
  (...fns) =>
  (valor) =>
    fns.reduceRight((acc, fn) => fn(acc), valor);

const calcular = compose(quadrado, dobrar, incrementar);
console.log(calcular(5)); // 144

// pipe (mais intuitivo)
const pipe =
  (...fns) =>
  (valor) =>
    fns.reduce((acc, fn) => fn(acc), valor);

const calcularPipe = pipe(incrementar, dobrar, quadrado);
console.log(calcularPipe(5)); // 144

// Processamento de string
const trim = (str) => str.trim();
const toLowerCase = (str) => str.toLowerCase();
const split = (sep) => (str) => str.split(sep);
const join = (sep) => (arr) => arr.join(sep);

const processarTexto = pipe(trim, toLowerCase, split(" "), join("-"));
console.log(processarTexto("  Olá Mundo  ")); // "olá-mundo"

// Currying para composição
const adicionar = (a) => (b) => a + b;
const multiplicar = (a) => (b) => a * b;

const calcularPreco = pipe(multiplicar(1.1), adicionar(5));
console.log(calcularPreco(100)); // 115

// Pipeline de dados
const usuarios = [
  { nome: "Ana", idade: 28, ativo: true, dep: "TI" },
  { nome: "Bruno", idade: 35, ativo: false, dep: "RH" },
  { nome: "Carlos", idade: 22, ativo: true, dep: "TI" },
];

const filtrar = (pred) => (arr) => arr.filter(pred);
const mapear = (fn) => (arr) => arr.map(fn);
const ordenar = (comp) => (arr) => [...arr].sort(comp);
const pegar = (n) => (arr) => arr.slice(0, n);
const prop = (chave) => (obj) => obj[chave];

const processarUsuarios = pipe(
  filtrar((u) => u.ativo),
  filtrar((u) => u.dep === "TI"),
  ordenar((a, b) => a.idade - b.idade),
  pegar(2),
  mapear(prop("nome"))
);

console.log(processarUsuarios(usuarios)); // ["Carlos", "Ana"]

// tap para debug
const tap = (fn) => (valor) => {
  fn(valor);
  return valor;
};

// pipe assíncrono
const pipeAsync =
  (...fns) =>
  (valor) =>
    fns.reduce(async (acc, fn) => fn(await acc), Promise.resolve(valor));

// Composição de enhancers
const withLogging =
  (fn) =>
  (...args) => {
    console.log("Args:", args);
    return fn(...args);
  };

const withTiming =
  (fn) =>
  (...args) => {
    const inicio = Date.now();
    const resultado = fn(...args);
    console.log(`Tempo: ${Date.now() - inicio}ms`);
    return resultado;
  };

const enhance = compose(withTiming, withLogging);
const somaEnhanced = enhance((a, b) => a + b);
somaEnhanced(5, 3);
