/**
 * Closures e Escopo Léxico
 *
 * Closure: função que mantém acesso ao escopo onde foi criada.
 * Escopo léxico: determinado pela posição do código na escrita.
 */

// Escopo léxico
function externa() {
  const msg = "Externa";
  function interna() {
    console.log(msg);
  }
  return interna;
}
const fn = externa();
fn(); // "Externa"

// Closure básico
function criarContador() {
  let contador = 0;
  return () => ++contador;
}

const contador1 = criarContador();
console.log(contador1()); // 1
console.log(contador1()); // 2

const contador2 = criarContador();
console.log(contador2()); // 1

// Closure com múltiplas funções
function criarBanco() {
  let saldo = 0;
  return {
    depositar: (valor) => (saldo += valor),
    sacar: (valor) => (valor <= saldo ? (saldo -= valor) : null),
    verSaldo: () => saldo,
  };
}

const conta = criarBanco();
conta.depositar(100);
conta.sacar(30);
console.log(conta.verSaldo()); // 70

// Factory function
function criarPessoa(nome) {
  let idade = 0;
  return {
    getNome: () => nome,
    getIdade: () => idade,
    aniversario: () => ++idade,
  };
}

// Problema com var em loops
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log("var:", i), 100); // 3, 3, 3
}

// Solução com let
for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log("let:", j), 200); // 0, 1, 2
}

// Closure para funções especializadas
function multiplicadorPor(fator) {
  return (numero) => numero * fator;
}
const dobrar = multiplicadorPor(2);
const triplicar = multiplicadorPor(3);

// Memoização
function memoize(fn) {
  const cache = {};
  return (...args) => {
    const key = JSON.stringify(args);
    if (!cache[key]) cache[key] = fn(...args);
    return cache[key];
  };
}

// Module pattern
const calculadora = (() => {
  let historico = [];

  return {
    somar: (a, b) => {
      const r = a + b;
      historico.push({ op: `${a}+${b}`, r });
      return r;
    },
    historico: () => [...historico],
  };
})();

// Logger com configuração
function criarLogger(prefixo) {
  return {
    info: (msg) => console.log(`[${prefixo}] INFO: ${msg}`),
    erro: (msg) => console.log(`[${prefixo}] ERRO: ${msg}`),
  };
}
