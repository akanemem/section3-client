// src/utils/summary.ts

import type { Transaction } from "../types/Transaction";

export const getMonthlySummary = (transactions: Transaction[], yearMonth: string) => {
  const monthData = transactions.filter((t) => t.date.startsWith(yearMonth));

  const income = monthData
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const expense = monthData
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = income - expense;

  return { income, expense, balance };
};
