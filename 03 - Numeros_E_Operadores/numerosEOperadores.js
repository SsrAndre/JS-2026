let idade = 28;
let gols = 1000;
let pi = 3.14; //Ponto para decimal
let exp = 2e10; //e10 vai definir quantos zeros vão ter. nesse caso são DEZ ZEROS 20000000000 
console.log(exp)

let somaString = '10' + 10
console.log(`'10'+ 10 Nesse caso ele vai somar a string com numero: ${somaString}`)
let soma = 100 + 50;// 150
let subtracao = 100 - 50;// 100 
let multiplicacao = 100 * 2;// 200
let divisao = 100 / 2;// 50
let expoente = 2 ** 4;// 16
let modulo = 14 % 5; //4

console.log(`${subtracao}`)

let testeNaN = 'Isso é 100 ' / 2;
console.log(`'Isso é 100' / 2 Se tentar dividir numero e string ele da um erro ${testeNaN}`)
//para validar um numero nada
console.log(`Para saber se é um NAN ${isNaN(testeNaN)}`)

console.log(isNaN(testeNaN));// Pra saber se é Numero
//____________________________________
//PARTE 2 SOBRE NUMEROS. Ordem para calcuclos, Começa sempre por Multiplicação e divisão e depois por soma e subtração.
let total1 = 20 + 5 * 2;// 30
let total2 = (20 + 5) * 2; //50
let total3 = 20 / 2 * 5;//50
let total4 = 10 + 10 * 2 + 20 / 2; //40

console.log(total4)

//Operadores Unarios
let incremento = 5;
console.log(incremento++); //++ antes ele já mostra o resultado do incremento no caso 6. ++ depois ele mostra o numero antigo 5  e só depois mostra o 6
console.log(incremento)

let incremento2 = 5;
console.log(++incremento2); //6 já começa adicionando 1 na frente
console.log(incremento2);
let x = 10
console.log(++x) // ++ antes
console.log(x++) // Depois ++
console.log(x++)// Resultado 


