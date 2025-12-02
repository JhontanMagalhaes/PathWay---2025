/**
 * Coercion em JavaScript
 *
 * Coercion é o processo de converter um valor de um tipo para outro.
 * Em JavaScript, isso pode acontecer de forma implícita (automática) ou explícita (manual).
 */

// Coercion implícita
console.log("5" + 2); // '52' (number 2 é convertido para string)
console.log("5" - 2); // 3   (string '5' é convertida para number)
console.log(true + 1); // 2  (true é convertido para 1)
console.log(false + "1"); // 'false1' (false é convertido para string)

// Coercion explícita
console.log(Number("123")); // 123
console.log(String(456)); // '456'
console.log(Boolean(0)); // false
console.log(Boolean("")); // false
console.log(Boolean("abc")); // true

// Exemplos práticos
const valor = "10";
const resultado = valor * 2; // valor é convertido para number
console.log(resultado);

const idade = 25;
const mensagem = "Idade: " + idade; // idade é convertido para string
console.log(mensagem);

// Cuidados com coercion
console.log(null == undefined); // true (coercion implícita)
console.log(null === undefined); // false (sem coercion)
console.log([] == false); // true (array vazio é convertido para false)
console.log([1] == true); // true ([1] vira '1', que vira 1)

// Função para demonstrar coercion explícita
function somaNumeros(a, b) {
  return Number(a) + Number(b);
}

console.log(somaNumeros("5", 10)); // 15
/* operators
===   Compara os valores e os tipos. Só retorna true se forem exatamente iguais.

== comparacao com coercao de tipo 
Compara dois valores convertendo  os tipos automaticamente, se forem diferentes.
*/
console.log("1" == "1");
console.log(1 == "2");

console.log(1 === "1");
console.log([] == []);
//ou vice versa
