/**
 * Callbacks e Assíncrono
 *
 * JavaScript é single-threaded com modelo assíncrono (Event Loop).
 */

// Callback básico
function processar(valor, callback) {
  callback(valor * 2);
}
processar(5, (r) => console.log(r)); // 10

// Callbacks em arrays
const numeros = [1, 2, 3, 4, 5];
numeros.forEach((n, i) => console.log(`${i}: ${n}`));
const quadrados = numeros.map((n) => n * n);
const pares = numeros.filter((n) => n % 2 === 0);

// setTimeout / setInterval
setTimeout(() => console.log("Após 1s"), 1000);

let contador = 0;
const intervalId = setInterval(() => {
  console.log(++contador);
  if (contador >= 3) clearInterval(intervalId);
}, 500);

// Event Loop - ordem de execução
console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve().then(() => console.log("C"));
console.log("D");
// Saída: A, D, C, B

// Callback pattern (Node.js style)
function dividir(a, b, callback) {
  setTimeout(() => {
    if (b === 0) callback(new Error("Divisão por zero"), null);
    else callback(null, a / b);
  }, 100);
}

dividir(10, 2, (err, result) => {
  if (err) console.error(err.message);
  else console.log(result);
});

// Callback Hell
function buscarUsuario(id, cb) {
  setTimeout(() => cb({ id, nome: "João" }), 100);
}

function buscarPedidos(usuario, cb) {
  setTimeout(() => cb([{ id: 1 }]), 100);
}

buscarUsuario(1, (usuario) => {
  buscarPedidos(usuario, (pedidos) => {
    console.log(pedidos);
  });
});

// Debounce
function debounce(fn, delay) {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
}

const buscar = debounce((termo) => console.log(`Buscando: ${termo}`), 300);
buscar("J");
buscar("Ja");
buscar("Java"); // Apenas esta executa

// Throttle
function throttle(fn, limite) {
  let esperando = false;
  return (...args) => {
    if (!esperando) {
      fn(...args);
      esperando = true;
      setTimeout(() => (esperando = false), limite);
    }
  };
}
