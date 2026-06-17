// EX.04 -Conversão de moeda (BRL para USD)- Pergunte ao usuário um valor em reais (R$). Use uma const COTACAO = 5.10 (1 USD = 5.10 BRL). Calcule o valor em dólares e mostre. Lembre: o resultado do prompt vem como STRING - você precisa converter

const dolar = 5.10;
let reais = parseFloat (prompt("Digite o valor em R$"))
let resultado = reais / dolar; 

alert (`O valor em dolar é: ${resultado.toFixed(2)}U$`)
