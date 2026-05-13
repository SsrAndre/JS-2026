// let possuiGraduacao = false;
// let possuiDoutorado = false;


// if (possuiGraduacao){

//     console.log("Possui Graduação");

// }else if(possuiDoutorado){
//     console.log("possui Doutorado. ");

// }else{
//     console.log("Não possui nada")
// }

//Retorna que possui gradução e não executa o else.

/*
Operador com === verificar se o conteudo é igual e a variavel
*/ 

//Booelan e Condicional 2
if((5 - 5) && (5 + 5) ){
    console.log('Verdadeiro')
}else{
    console.log('false')
}


let condicional = (5 - 10) && (5 + 5)
if(condicional ){ 
    console.log('Verdadeiro', condicional)
}else{
    console.log('false')
}

//O operador && verifica as duas condições

//Operador Logico OU = || Ele busca sempre o verdeiro. achou ele nem continua verificando o restante.

let condicional2 = (5 - 5) || ( 5 + 5) || (10 - 2);

if(condicional2){
    console.log('É verdadeiro ou falso? ', condicional2)
   
}else{
    console.log("E")
}

