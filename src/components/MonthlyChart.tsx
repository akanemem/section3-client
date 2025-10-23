// src/components/MonthlyChart.tsx

import React, { useEffect, useMemo, useState } from "react";
import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { CircularProgress } from "@mui/material";
import {
  convertToMonthly,
  convertToCategoryTotalsByType,
  type MonthlyData,
  type CategorySummary,
} from "../utils/dataTransform";
import type { Transaction } from "../types/Transaction";

// 🎨 テーマカラー統一
const COLORS = {
  lavender: "#A593E0",
  mist: "#E0E3DA",
  navy: "#566270",
  ivory: "#FFFFF3",
};

// 円グラフ配色
const EXPENSE_COLORS = [
  COLORS.navy,
  "#78808F",
  "#707A89",
  "#9EA8B1",
  COLORS.mist,
];

const INCOME_COLORS = [
  COLORS.lavender,
  "#B5A7EB",
  "#CFC7F2",
  "#DCD5F8",
  "#EAE6FB",
];

const MonthlyChart: React.FC = () => {
  const [all, setAll] = useState<Transaction[]>([]);
  const [data, setData] = useState<MonthlyData[]>([]);
  const [incomeCategoryData, setIncomeCategoryData] = useState<CategorySummary[]>([]);
  const [expenseCategoryData, setExpenseCategoryData] = useState<CategorySummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const years = useMemo(() => {
    const setYears = new Set(all.map((t) => t.date.slice(0, 4)));
    return Array.from(setYears).sort((a, b) => b.localeCompare(a));
  }, [all]);

  const [year, setYear] = useState<string>("");

  useEffect(() => {
    const filtered = year === "" ? all : all.filter((t) => t.date.startsWith(year));
    setData(convertToMonthly(filtered));
    const { incomeData, expenseData } = convertToCategoryTotalsByType(filtered);
    setIncomeCategoryData(incomeData);
    setExpenseCategoryData(expenseData);
  }, [year, all]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("http://localhost:4000/transactions");
        if (!res.ok) throw new Error("データ取得に失敗しました");
        const list: Transaction[] = await res.json();
        setAll(list);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const maxAbs = useMemo(() => {
    const vals = data.flatMap((d) => [d.income, d.expense, Math.abs(d.net)]);
    const m = Math.max(1000, ...vals);
    return Math.ceil(m * 1.1);
  }, [data]);

  if (loading) {
    return (
      <div className="p-6 flex justify-center">
        <CircularProgress />
      </div>
    );
  }

  if (error) {
    return <p className="text-red-500 p-6">エラー: {error}</p>;
  }

  return (
    <div className="bg-ivory rounded-2xl shadow-md p-6">
      <div className="mb-4 flex items-center gap-3">
        <h2 className="text-xl font-bold text-navy">📈 月別 入金/出金 + 収支</h2>
        <select
          className="border rounded px-3 py-2 text-sm text-navy bg-mist"
          value={year}
          onChange={(e) => setYear(e.target.value)}
        >
          <option value="">すべての年</option>
          {years.map((y) => (
            <option key={y} value={y}>
              {y}年
            </option>
          ))}
        </select>
      </div>

      {/* 📊 棒グラフ＋折れ線 */}
      <ResponsiveContainer width="100%" height={320}>
        <ComposedChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
          <CartesianGrid stroke={COLORS.mist} strokeDasharray="3 3" />
          <XAxis dataKey="month" tick={{ fill: COLORS.navy }} />
          <YAxis domain={[0, maxAbs]} tick={{ fill: COLORS.navy }} />
          <Tooltip
            contentStyle={{
              backgroundColor: COLORS.ivory,
              borderRadius: "10px",
              border: `1px solid ${COLORS.mist}`,
            }}
          />
          <Legend />
          <Bar dataKey="income" name="入金" stackId="total" fill={COLORS.lavender} />
          <Bar dataKey="expense" name="出金" stackId="total" fill={COLORS.navy} />
          <Line
            type="monotone"
            dataKey="net"
            name="収支（入-出）"
            stroke={COLORS.lavender}
            strokeWidth={3}
            dot={{ fill: COLORS.navy }}
          />
        </ComposedChart>
      </ResponsiveContainer>

      {/* 💸 円グラフ */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-mist rounded-xl p-4 shadow-sm">
          <h2 className="text-lg font-semibold mb-3 text-navy">💸 出金カテゴリ別</h2>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={expenseCategoryData}
                dataKey="value"
                nameKey="category"
                cx="50%"
                cy="50%"
                outerRadius={90}
                label
              >
                {expenseCategoryData.map((_entry, index) => (
                  <Cell
                    key={`cell-expense-${index}`}
                    fill={EXPENSE_COLORS[index % EXPENSE_COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip
                formatter={(value: number) => [`¥${value.toLocaleString()}`, "金額"]}
                contentStyle={{
                  backgroundColor: COLORS.ivory,
                  borderRadius: "8px",
                  border: `1px solid ${COLORS.mist}`,
                }}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-lavender rounded-xl p-4 shadow-sm text-ivory">
          <h2 className="text-lg font-semibold mb-3">💰 入金カテゴリ別</h2>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={incomeCategoryData}
                dataKey="value"
                nameKey="category"
                cx="50%"
                cy="50%"
                outerRadius={90}
                label
              >
                {incomeCategoryData.map((_entry, index) => (
                  <Cell
                    key={`cell-income-${index}`}
                    fill={INCOME_COLORS[index % INCOME_COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip
                formatter={(value: number) => [`¥${value.toLocaleString()}`, "金額"]}
                contentStyle={{
                  backgroundColor: COLORS.ivory,
                  borderRadius: "8px",
                  border: `1px solid ${COLORS.mist}`,
                }}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default MonthlyChart;
