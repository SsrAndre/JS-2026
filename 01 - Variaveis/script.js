//Resposavel por guardar dados na memoria.
//inicia com apalavra VAR, LET ou CONST.
let nome = "Andre";

console.log(nome); //Mostra pro usuario

let preco = 25;
let totalComprado = 5;
let totalPreco = totalComprado * preco;
// let teste = 'Funcionando'
console.log(totalPreco)
// console.log(teste)

//Pode se criar varias variaveis ao mesmo tempo.
var pais = 'Brasil',
    estado = 'Rio de Janeiro';
console.log(pais)
console.log(estado)


let semDefinir; //Criando Variaveis sem Definir
console.log(semDefinir)
//Vai retornar UNDERFINED

//entendendo Hoisting - São movidas para cima do código mas o valor atribuido não é movido.

// -- MUDAR O VALOR ATRIBUIDO DA VARIAVEL.
var carro = 'Fox'
console.log(carro)

carro = 'Fiat Uno'
console.log(carro)

let academia = 'Smart Fit'
console.log(academia)
//Alterando
academia = 'Gaviões'
console.log(academia)

//Const é uma variavel unica e por isso nao pode ser Alterada
// const possuiFaculdade = true;
// possuiFaculdade = false;
//retorna um erro