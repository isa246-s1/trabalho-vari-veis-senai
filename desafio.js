/*
====================================
DESAFIO DE VARIÁVEIS EM JAVASCRIPT
====================================

Complete o código abaixo.

Você deverá usar:

- variáveis
- declaração
- inicialização
- escopo
*/


// =============================
// 1 - ARMAZENANDO DADOS
// =============================

// crie uma variável chamada nomeAluno
let nomeAluno = "Isabel";

// crie duas variáveis chamadas nota1 e nota2
let nota1 = 8;
let nota2 = 7;


// =============================
// 2 - DECLARAÇÃO
// =============================

// declare uma variável chamada media
let media;


// =============================
// 3 - INICIALIZAÇÃO
// =============================

// calcule a média das notas
// formula:
// (nota1 + nota2) / 2

media = (nota1 + nota2) / 2;


// =============================
// 4 - ESCOPO
// =============================

// Regra:
// média >= 6 aprovado
// média < 6 reprovado

let resultado;

if (media >= 6) {
    resultado = "Aprovado";
} else {
    resultado = "Reprovado";
}


// =============================
// 5 - SAÍDA DO PROGRAMA
// =============================

console.log("Aluno:", nomeAluno)
console.log("Nota 1:", nota1)
console.log("Nota 2:", nota2)

console.log("Média:", media)

// mostrar resultado
console.log("Resultado:", resultado)