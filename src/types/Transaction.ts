// src/types/Transaction.ts
export interface Transaction {
  id?: number;
  type: "income" | "expense";
  category: string;
  desc: string;
  amount: number;
  date: string;
}
