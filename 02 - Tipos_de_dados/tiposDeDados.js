let nome = ("Andre")
console.log(nome)
console.log('André é do tipo: ' + typeof nome);

let esporte = 'corrida'
console.log(typeof esporte); //typeof serve para verificar o tipo do dado da variavel


//Somando Strings
let name = 'Rafael'
let sobrenome = 'Rodrigues'
let nomeCompleto = name + ' ' + sobrenome
console.log(`Meu nome completo é: ${nomeCompleto}`)


// Usando BARRA// pra usar um codigo especial 
let frase2 = 'Usar as \"ASPAS"\ no codigo'
console.log(frase2)

//Aprendendo a usar Template String pra concatenar
let gols = 500;
let frase3 = `Romario fez ${gols * 2} gols na copa do mundo`
console.log(frase3)
console.log(typeof frase3)

let ovo = 20;
let descOvo = `O preço do ovo acabou de aumentar para ${ovo} reais`
console.log(descOvo)

/*
em JS existem dados primitivos. São dados que nunca mudam
ex:
let a = 10;
let b = a;

b = 20;

console.log(a); // 10 (não mudou)

Lista dos 7 Dados primitivos:

var nome = 'André'; // String
var idade = 28; // Number
var possuiFaculdade = true; // Boolean
var time; // Undefined
var comida = null; // Null
var simbolo = Symbol() // Symbol
var novoObjeto = {} // Object

*/