// Qual o resultado da seguinte expressão?
var total = 10 + 5 * 2 / 2 + 20;
console.log(`Exercicio: ${total}`)

// Crie duas expressões que retornem NaN
let nan1 = 'TesteNAN' / 2
console.log(`Retornando  ${nan1}`)

// Somar a string '200' com o número 50 e retornar 250
let somaString = +'200' + 50 //+ na frente transforma em numero
console.log(`Somando String com numero: ${somaString}`)

// Incremente o número 5 e retorne o seu valor incrementado
let incremento = 5
console.log(`Valor 5 e valor incrementado: ${++incremento}`)

// Como dividir o peso por 2?
var numero = '80';
var unidade = 'kg';
var peso = numero + unidade; // '80kg'
var pesoPorDois = peso / 2; // NaN (Not a Number)