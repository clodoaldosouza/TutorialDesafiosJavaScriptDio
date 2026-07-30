// DELETAR ESSE BLOCO inicio
const {gets, print} = require('../src/utils/utils'); // TODO: IMPORTANTE : Comentar ou remover esta linha quando usar na plataforma da DIO!
// Desafio Estilizando o Nome do Brinquedo: https://web.dio.me/coding/explorando-html-e-css-com-logica-de-programacao/algorithm/estilizando-o-nome-do-brinquedo?back=/track/coding-future-front-end-do-zero
// DELETAR ESSE BLOCO fim

// javascript <-- Comentar ou excluir esta linha!
// Desafios JavaScript na DIO têm funções "gets" e "print" acessíveis globalmente:
//- "gets" : lê UMA linha com dado(s) de entrada (inputs) do usuário;
//- "print" : imprime um texto de saída (output), pulando linha.

const cor = gets();
const tamanhoFonte = gets();
const nomeBrinquedo = gets();

// TODO: Construa a tag <h1> com o estilo CSS, completando com as variáveis representando cada estilização
const resultado = `<h1 style="color: ${cor}; font-size: ${tamanhoFonte};">${nomeBrinquedo}</h1>`;

// Exibindo o resultado no console
print(resultado);
