// src/utils/dataTransform.ts

import type { Transaction } from "../types/Transaction";

// 月別データ型
export type MonthlyData = {
  month: string;
  income: number;
  expense: number;
  net: number;
};

// カテゴリ別のサマリーデータ（円グラフ用）
export type CategorySummary = {
  category: string;
  value: number;
};

// 📊 月別 入金/出金/収支に変換
export function convertToMonthly(transactions: Transaction[]): MonthlyData[] {
  const map: Record<string, { income: number; expense: number }> = {};

  transactions.forEach((t) => {
    const month = t.date.slice(0, 7); // "YYYY-MM"
    if (!map[month]) {
      map[month] = { income: 0, expense: 0 };
    }

    if (t.amount >= 0) {
      map[month].income += t.amount;
    } else {
      map[month].expense += Math.abs(t.amount);
    }
  });

  return Object.entries(map)
    .map(([month, { income, expense }]) => ({
      month,
      income,
      expense,
      net: income - expense,
    }))
    .sort((a, b) => a.month.localeCompare(b.month));
}

// 📌 カテゴリ別 入金/出金 の集計
export function convertToCategoryTotalsByType(transactions: Transaction[]): {
  incomeData: CategorySummary[];
  expenseData: CategorySummary[];
} {
  const incomeMap: Record<string, number> = {};
  const expenseMap: Record<string, number> = {};

  transactions.forEach((t) => {
    const cat = t.category || "未分類";
    if (t.amount >= 0) {
      incomeMap[cat] = (incomeMap[cat] || 0) + t.amount;
    } else {
      expenseMap[cat] = (expenseMap[cat] || 0) + Math.abs(t.amount);
    }
  });

  const incomeData = Object.entries(incomeMap).map(([category, value]) => ({ category, value }));
  const expenseData = Object.entries(expenseMap).map(([category, value]) => ({ category, value }));

  return { incomeData, expenseData };
}
