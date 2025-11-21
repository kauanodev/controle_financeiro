import { listExpenses } from "../http/documentation/expenses-list.js";


const listExpensesTeste = listExpenses
export function expensesDistrutes(listExpenses) {

//   if (typeof amount !== "number" || amount < 0) {
//     throw new Error("Invalid amount");
//   } 

listExpenses.forEach(element => {
    console.log(element);
});

}


expensesDistrutes(listExpensesTeste);