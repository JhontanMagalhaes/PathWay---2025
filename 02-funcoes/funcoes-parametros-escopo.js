/**
 * Parâmetros, Argumentos, Return, Escopo e Contexto (this)
 *
 * Conceitos fundamentais para entender como funções funcionam em JavaScript.
 */

// =======================================
// Parâmetros vs Argumentos
// =======================================
// Parâmetros: variáveis definidas na declaração da função
// Argumentos: valores reais passados na chamada da função

function apresentar(nome, idade) {
  // 'nome' e 'idade' são PARÂMETROS
  console.log(`Nome: ${nome}, Idade: ${idade}`);
}

apresentar("Ana", 28); // "Ana" e 28 são ARGUMENTOS

// =======================================
// Parâmetros com Valores Padrão (ES6+)
// =======================================

function saudacao(nome = "Visitante", horario = "dia") {
  return `Bom ${horario}, ${nome}!`;
}

console.log(saudacao()); // "Bom dia, Visitante!"
console.log(saudacao("Carlos")); // "Bom dia, Carlos!"
console.log(saudacao("Maria", "noite")); // "Bom noite, Maria!"

// =======================================
// Rest Parameters (...args)
// =======================================
// Permite receber número indefinido de argumentos como array

function somarTodos(...numeros) {
  return numeros.reduce((acc, num) => acc + num, 0);
}

console.log(somarTodos(1, 2, 3)); // 6
console.log(somarTodos(1, 2, 3, 4, 5)); // 15

// Combinando parâmetros normais com rest
function multiplicarPor(multiplicador, ...valores) {
  return valores.map((v) => v * multiplicador);
}

console.log(multiplicarPor(2, 1, 2, 3)); // [2, 4, 6]

// =======================================
// Desestruturação em Parâmetros
// =======================================

// Com objetos
function exibirUsuario({ nome, email, idade = 18 }) {
  console.log(`${nome} (${idade}) - ${email}`);
}

const usuario = { nome: "Pedro", email: "pedro@email.com", idade: 30 };
exibirUsuario(usuario); // "Pedro (30) - pedro@email.com"

// Com arrays
function primeiroESegundo([primeiro, segundo]) {
  return `Primeiro: ${primeiro}, Segundo: ${segundo}`;
}

console.log(primeiroESegundo([10, 20, 30])); // "Primeiro: 10, Segundo: 20"

// =======================================
// Return
// =======================================
// - Encerra a execução da função
// - Retorna um valor (ou undefined se omitido)

function calcularArea(largura, altura) {
  if (largura <= 0 || altura <= 0) {
    return 0; // Early return
  }
  return largura * altura;
}

console.log(calcularArea(5, 3)); // 15
console.log(calcularArea(-1, 5)); // 0

// Retornando múltiplos valores com array ou objeto
function dividirComResto(dividendo, divisor) {
  return {
    quociente: Math.floor(dividendo / divisor),
    resto: dividendo % divisor,
  };
}

const resultado = dividirComResto(17, 5);
console.log(resultado); // { quociente: 3, resto: 2 }

// =======================================
// Escopo
// =======================================

// Escopo Global
var globalVar = "Global com var";
let globalLet = "Global com let";

function testarEscopo() {
  // Escopo Local (da função)
  var localVar = "Local da função";

  if (true) {
    // Escopo de Bloco
    let blocoLet = "Escopo de bloco";
    var blocoVar = "Var ignora bloco"; // var não respeita bloco!
    console.log(blocoLet); // Funciona
  }

  // console.log(blocoLet); // Erro! let respeita escopo de bloco
  console.log(blocoVar); // Funciona! var não respeita bloco
}

testarEscopo();

// Escopo Léxico (Closure)
function externa() {
  const mensagem = "Olá do escopo externo";

  function interna() {
    console.log(mensagem); // Acessa variável do escopo pai
  }

  return interna;
}

const funcaoInterna = externa();
funcaoInterna(); // "Olá do escopo externo"

// =======================================
// Contexto (this)
// =======================================
// 'this' se refere ao objeto que está executando a função

// 1. Em método de objeto - this = objeto
const pessoa = {
  nome: "Lucas",
  apresentar() {
    console.log(`Olá, eu sou ${this.nome}`);
  },
};

pessoa.apresentar(); // "Olá, eu sou Lucas"

// 2. Em função regular (não strict) - this = global/window
function funcaoRegular() {
  console.log("this em função regular:", this);
}
// funcaoRegular(); // Window (browser) ou global (Node)

// 3. Arrow function - this = contexto léxico (herda do pai)
const objeto = {
  nome: "Objeto",
  metodoRegular: function () {
    console.log("Regular this:", this.nome); // "Objeto"

    const arrowInterna = () => {
      console.log("Arrow this:", this.nome); // "Objeto" (herda do pai)
    };
    arrowInterna();
  },
  metodoArrow: () => {
    // CUIDADO: arrow em método perde o this do objeto
    console.log("Arrow como método:", this.nome); // undefined
  },
};

objeto.metodoRegular();
objeto.metodoArrow();

// =======================================
// Alterando o Contexto: call, apply, bind
// =======================================

function cumprimentar(saudacao, pontuacao) {
  console.log(`${saudacao}, ${this.nome}${pontuacao}`);
}

const pessoa1 = { nome: "Alice" };
const pessoa2 = { nome: "Bob" };

// call - chama função com this definido (argumentos separados)
cumprimentar.call(pessoa1, "Olá", "!"); // "Olá, Alice!"

// apply - igual ao call, mas argumentos em array
cumprimentar.apply(pessoa2, ["Oi", "..."]); // "Oi, Bob..."

// bind - retorna nova função com this fixo
const cumprimentarAlice = cumprimentar.bind(pessoa1);
cumprimentarAlice("Hey", "!!!"); // "Hey, Alice!!!"

// =======================================
// Exemplo Prático: Problema comum com this
// =======================================

const contador = {
  valor: 0,
  incrementar() {
    // Problema: callback perde o this
    // setTimeout(function() {
    //   this.valor++; // this não é mais o contador!
    // }, 1000);

    // Solução 1: Arrow function (herda this)
    setTimeout(() => {
      this.valor++;
      console.log("Valor incrementado:", this.valor);
    }, 100);

    // Solução 2: Guardar referência
    // const self = this;
    // setTimeout(function() {
    //   self.valor++;
    // }, 1000);
  },
};

contador.incrementar();
