/**
 * Imutabilidade e Funções Puras
 *
 * Função pura: mesmo input = mesmo output, sem efeitos colaterais
 * Imutabilidade: não modificar dados, criar novos
 */

// Função pura
const somar = (a, b) => a + b;

// Função impura (depende de estado externo)
let taxa = 0.1;
const calcularComTaxa = (valor) => valor + valor * taxa;

// Função impura (modifica estado externo)
let contador = 0;
const incrementar = () => contador++;

// Imutabilidade com arrays
const original = [1, 2, 3];

// Adicionar
const comQuatro = [...original, 4];
const comZero = [0, ...original];

// Remover
const semPrimeiro = original.slice(1);
const semDois = original.filter((n) => n !== 2);

// Atualizar
const dobrados = original.map((n) => n * 2);
const atualizarSegundo = original.map((n, i) => (i === 1 ? 99 : n));

// Inserir/remover em posição
const inserirNaPosicao = (arr, index, valor) => [
  ...arr.slice(0, index),
  valor,
  ...arr.slice(index),
];

const removerNaPosicao = (arr, index) => [
  ...arr.slice(0, index),
  ...arr.slice(index + 1),
];

// Imutabilidade com objetos
const pessoa = {
  nome: "Maria",
  idade: 30,
  endereco: { cidade: "São Paulo" },
};

// Atualizar propriedade
const pessoaMaisVelha = { ...pessoa, idade: 31 };

// Atualizar propriedade aninhada
const pessoaNovaCidade = {
  ...pessoa,
  endereco: { ...pessoa.endereco, cidade: "Rio" },
};

// Utilitários
const setProperty = (obj, chave, valor) => ({ ...obj, [chave]: valor });

const removeProperty = (obj, chave) => {
  const { [chave]: _, ...resto } = obj;
  return resto;
};

// Memoização para funções puras
function memoize(fn) {
  const cache = new Map();
  return (...args) => {
    const key = JSON.stringify(args);
    if (!cache.has(key)) cache.set(key, fn(...args));
    return cache.get(key);
  };
}

// Deep clone
const deepClone = (obj) => JSON.parse(JSON.stringify(obj));
// ou: structuredClone(obj) em ambientes modernos
