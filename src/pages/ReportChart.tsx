import React, { useEffect, useState } from "react";
import type { Transaction } from "../types/Transaction";
import { convertToCategoryTotalsByType } from "../utils/dataTransform";
import CategoryPieChart from "../components/CategoryPieChart";
import { Select, MenuItem } from "@mui/material";
import type { CategorySummary } from "../utils/dataTransform";

const ReportChart = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [filterYear, setFilterYear] = useState<string>("");
  const [filterMonth, setFilterMonth] = useState<string>("");
  const [incomeData, setIncomeData] = useState<CategorySummary[]>([]);
  const [expenseData, setExpenseData] = useState<CategorySummary[]>([]);

  useEffect(() => {
    fetch("http://localhost:4000/transactions")
      .then((res) => res.json() as Promise<Transaction[]>)
      .then((list) => setTransactions(list))
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    const yearMonth = filterMonth ? `${filterYear}-${filterMonth.padStart(2, "0")}` : undefined;
    const filtered = transactions.filter(t => {
      const tYM = t.date.slice(0, 7);
      if (yearMonth) return tYM === yearMonth;
      if (filterYear) return t.date.startsWith(filterYear);
      return true;
    });
    const { incomeData, expenseData } = convertToCategoryTotalsByType(filtered);
    setIncomeData(incomeData);
    setExpenseData(expenseData);
  }, [transactions, filterYear, filterMonth]);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">カテゴリ別円グラフ</h1>

      {/* 年選択 */}
      <Select
        value={filterYear}
        onChange={(e) => {
          setFilterYear(e.target.value as string);
          setFilterMonth("");
        }}
      >
        <MenuItem value="">全期間</MenuItem>
        {["2024", "2025"].map((y) => (
          <MenuItem key={y} value={y}>{y}年</MenuItem>
        ))}
      </Select>

      {/* 月選択 */}
      {filterYear && (
        <Select
          value={filterMonth}
          onChange={(e) => setFilterMonth(e.target.value as string)}
        >
          <MenuItem value="">全月</MenuItem>
          {Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, "0")).map((m) => (
            <MenuItem key={m} value={m}>{m}月</MenuItem>
          ))}
        </Select>
      )}

      {/* 円グラフ */}
      <CategoryPieChart data={incomeData} type="income" />
      <CategoryPieChart data={expenseData} type="expense" />
    </div>
  );
};

export default ReportChart;
