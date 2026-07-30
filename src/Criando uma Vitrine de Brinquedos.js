// DELETAR ESSE BLOCO inicio
const {gets, print} = require('./utils/utils'); // TODO: IMPORTANTE : Comentar ou remover esta linha quando usar na plataforma da DIO!
// Criando uma Vitrine de Brinquedos: https://web.dio.me/coding/explorando-html-e-css-com-logica-de-programacao/algorithm/criando-uma-vitrine-de-brinquedos?back=/track/coding-future-front-end-do-zero
// DELETAR ESSE BLOCO fim

// javascript <-- Comentar ou excluir esta linha!
// Desafios JavaScript na DIO têm funções "gets" e "print" acessíveis globalmente:
//- "gets" : lê UMA linha com dado(s) de entrada (inputs) do usuário;
//- "print" : imprime um texto de saída (output), pulando linha.

// Capturando os nomes dos brinquedos
let brinquedo1 = gets();
let brinquedo2 = gets();
let brinquedo3 = gets();

// Imprimindo a lista
print("<ul>");
print(`<li>${brinquedo1}</li>`);
// TODO: Preencha o código abaixo com as variáveis que representam os nomes dos brinquedos
print(`<li>${brinquedo2}</li>`);
print(`<li>${brinquedo3}</li>`);
print("</ul>");
