import { allocateAmount } from "./allocate-amount.js";
import { tithe } from "./tithe.js";
import { percents } from "../../api/src/documentation/percents.js";

export function toDistribute(amount) {
  console.log(typeof amount)
  if (typeof amount !== "number" || amount < 0) {
    throw new Error("Invalid amount");
  }
  const titheAmount = tithe(amount);

  const restWage = amount - titheAmount;
  const investmentsAmount = allocateAmount(restWage, percents.investiments);
  const expensesAmount = allocateAmount(restWage, percents.expenses);
  const meAmount = allocateAmount(restWage, percents.me);
  return {
    tithe: titheAmount,
    investments: investmentsAmount,
    expenses: expensesAmount,
    me: meAmount,
  };
}
