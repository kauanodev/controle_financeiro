import { toDistribute } from "./app/src/use-cases/distribution.js";
const button = document.getElementById("calculate");
//TODO FIX THIS VALUE TO GET FROM INPUT
button.addEventListener("click", () => {
  const wageInput = document.getElementById("wage");
  const wageValue = parseFloat(wageInput.value);
  const resultDiv = document.getElementById("result");

  const distributed = toDistribute(wageValue);
  console.log(distributed);
  resultDiv.innerHTML = `
      <p>Dízimo: R$ ${distributed.tithe.toFixed(2)}</p>
      <p>Investimentos: R$ ${distributed.investments.toFixed(2)}</p>
      <p>Despesas: R$ ${distributed.expenses.toFixed(2)}</p>
      <p>Para Mim: R$ ${distributed.me.toFixed(2)}</p>
    `;
});
