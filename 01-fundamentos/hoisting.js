// Conceito de Hoisting
// Tradução literal = Içamento
// Comportamento JavaScript de puxa declarações para o topo do escopo
console.log(a); // undefined
var a = 10;
console.log(a); // 10

// Funções também sofrem hoisting
testeHoisting();

function testeHoisting() {
  console.log("Função foi içada!");
}

var testeExpressao = function () {
  console.log("Expressão de função");
};
testeExpressao();
console.log("\n--- Exemplos adicionais de hoisting ---");

// Hoisting com let e const (não são içadas como var) por conta da TDZ ou {zona morta}
const c = 30;
console.log(c);

// Hoisting dentro de funções com var
function exemploHoisting() {
  console.log(d);
  debugger; // undefined
  var d = 40;
  console.log(d); // 40
}
exemploHoisting();
// Hoisting não ocorre em arrow functions atribuídas a variáveis
owFunc = () => {
  console.log("Arrow function");
};
arrowFunc();
