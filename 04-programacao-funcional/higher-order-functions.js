/**
 * Higher-Order Functions
 *
 * Funções que recebem funções como argumento ou retornam funções.
 */

// Recebe função
function processar(array, callback) {
  const resultado = [];
  for (const item of array) {
    resultado.push(callback(item));
  }
  return resultado;
}

const numeros = [1, 2, 3, 4, 5];
const dobrados = processar(numeros, (n) => n * 2);

// Retorna função
function criarSaudacao(saudacao) {
  return (nome) => `${saudacao}, ${nome}!`;
}

const bomDia = criarSaudacao("Bom dia");
console.log(bomDia("Maria")); // "Bom dia, Maria!"

// HOFs nativas
const produtos = [
  { nome: "Notebook", preco: 3000, categoria: "Tech" },
  { nome: "Mouse", preco: 150, categoria: "Tech" },
  { nome: "Camisa", preco: 80, categoria: "Roupas" },
];

const nomes = produtos.map((p) => p.nome);
const tech = produtos.filter((p) => p.categoria === "Tech");
const total = produtos.reduce((acc, p) => acc + p.preco, 0);
const mouse = produtos.find((p) => p.nome === "Mouse");
const temCaro = produtos.some((p) => p.preco > 2000);
const todosBaratos = produtos.every((p) => p.preco < 5000);

// Encadeamento
const totalTechComDesconto = produtos
  .filter((p) => p.categoria === "Tech")
  .map((p) => ({ ...p, precoFinal: p.preco * 0.9 }))
  .reduce((acc, p) => acc + p.precoFinal, 0);

// HOF para validação
function criarValidador(condicao, erro) {
  return (valor) =>
    condicao(valor) ? { valido: true } : { valido: false, erro };
}

const validarMaiorQue18 = criarValidador((idade) => idade >= 18, "Menor de 18");

// HOF once - executa apenas uma vez
function once(fn) {
  let executada = false;
  let resultado;
  return (...args) => {
    if (!executada) {
      resultado = fn(...args);
      executada = true;
    }
    return resultado;
  };
}

// HOF withLogging
function withLogging(fn) {
  return (...args) => {
    console.log("Args:", args);
    const resultado = fn(...args);
    console.log("Resultado:", resultado);
    return resultado;
  };
}

// Currying
const somarCurried = (a) => (b) => (c) => a + b + c;
console.log(somarCurried(1)(2)(3)); // 6

const somarCinco = somarCurried(5);
console.log(somarCinco(10)(3)); // 18

// Pipeline
const usuarios = [
  { nome: "Ana", idade: 25, ativo: true },
  { nome: "Bruno", idade: 17, ativo: true },
  { nome: "Carlos", idade: 30, ativo: false },
];

const nomesAtivosAdultos = usuarios
  .filter((u) => u.ativo)
  .filter((u) => u.idade >= 18)
  .map((u) => u.nome)
  .sort();

console.log(nomesAtivosAdultos); // ["Ana"]
