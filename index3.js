let income = Number(prompt("Enter your monthly income:"));

let rent = Number(prompt("Enter your rent:"));
let groceries = Number(prompt("Enter your groceries:"));
let transport = Number(prompt("Enter your transport:"));

let totalExpenses = rent + groceries + transport;

let remaining = income - totalExpenses;
let percentageSpent = (totalExpenses / income) * 100;
let message = "";
if (totalExpenses > income) {
  message = "You are overspending!";
} else {
  message = "You are within budget.";
}
alert(
  "Total Expenses: " + totalExpenses +
  "\nRemaining Balance: " + remaining +
  "\nPercentage Spent: " + percentageSpent.toFixed(0) + "%" +
  "\nMessage: " + message
);
