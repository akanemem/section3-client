// src/pages/Home.tsx
import React, { useEffect, useState } from "react";
import Calendar from "react-calendar";
import { Button } from "@mui/material";
import { Link } from "react-router-dom";
import { getMonthlySummary } from "../utils/summary";
import type { Transaction } from "../types/Transaction";
import SummaryCards from "../components/SummaryCards";

const Home = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("http://localhost:4000/transactions");
        if (!res.ok) throw new Error("データ取得に失敗しました");
        const data: Transaction[] = await res.json();
        setTransactions(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const yearMonth = `${selectedDate.getFullYear()}-${String(
    selectedDate.getMonth() + 1
  ).padStart(2, "0")}`;

  const summary = getMonthlySummary(transactions, yearMonth);
  const selectedDateStr = selectedDate.toISOString().split("T")[0];
  const dailyTransactions = transactions.filter(
    (t) => t.date === selectedDateStr
  );

  if (loading) return <p className="p-6">読み込み中...</p>;
  if (error) return <p className="text-red-500 p-6">エラー: {error}</p>;

  return (
    <div className="min-h-screen bg-ivory py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* タイトル */}
        <h1 className="text-3xl font-bold text-navy mb-4">💰 家計簿 💰</h1>

        {/* 新規登録ボタン */}
        <Link to="/form">
          <Button
            variant="contained"
            sx={{
              backgroundColor: "#A593E0",
              "&:hover": { backgroundColor: "#8E7CD5" },
              fontWeight: "bold",
              borderRadius: "12px",
              padding: "8px 20px",
            }}
          >
            ＋ 新規登録
          </Button>
        </Link>

        {/* サマリーカード */}
        <SummaryCards
          income={summary.income}
          expense={summary.expense}
          balance={summary.balance}
        />

        {/* カレンダー＋明細 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* カレンダー */}
          <div className="bg-mist rounded-2xl shadow-md p-6">
            <h2 className="text-lg font-semibold mb-3 text-navy">🗓 カレンダー</h2>
            <Calendar
              className="w-full text-navy bg-mist rounded-xl p-2"
              value={selectedDate}
              onChange={(value) => setSelectedDate(value as Date)}
              locale="ja-JP"
            />
          </div>

          {/* 日別取引明細 */}
          <div className="bg-lavender text-ivory rounded-2xl shadow-md p-6">
            <h2 className="text-lg font-semibold mb-3">📅 {selectedDateStr} の入出金</h2>
            {dailyTransactions.length === 0 ? (
              <p className="text-ivory/80">特になし</p>
            ) : (
              <ul className="divide-y divide-ivory/20">
                {dailyTransactions.map((t) => (
                  <li key={t.id} className="py-2 flex justify-between">
                    <span>{t.desc}</span>
                    <span
                      className={`font-semibold ${
                        t.type === "income"
                          ? "text-ivory"
                          : "text-mist"
                      }`}
                    >
                      {t.type === "income" ? "+" : "-"}¥
                      {t.amount.toLocaleString()}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
