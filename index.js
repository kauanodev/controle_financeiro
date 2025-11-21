import { toDistribute } from './app/src/use-cases/distribution.js';
const button = document.getElementById('calculate');
const wageInput = document.getElementById('wage');
const wageValue = wageInput.value 
const resultDiv = document.getElementById('result');


//TODO FIX THIS VALUE TO GET FROM INPUT
button.addEventListener('click', () => {
     console.log(wageValue)
   const distributeds = toDistribute(wageValue);

    resultDiv.innerHTML = `
      <p>Dízimo: R$ ${distributeds.tithe.toFixed(2)}</p>
      <p>Investimentos: R$ ${distributeds.investments.toFixed(2)}</p>
      <p>Despesas: R$ ${distributeds.expenses.toFixed(2)}</p>
      <p>Para Mim: R$ ${distributeds.me.toFixed(2)}</p>
    `;
});