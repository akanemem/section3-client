// src/pages/Dashboard.tsx

import React, { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import SummaryCards from "../components/SummaryCards";
import MonthlyChart from "../components/MonthlyChart";
import { Button } from "@mui/material";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const data = [
    { date: "2025-01-01", income: 120000, expense: 80000 },
    { date: "2025-02-01", income: 100000, expense: 90000 },
    { date: "2025-03-01", income: 130000, expense: 70000 },
  ];

  const totalIncome = data.reduce((sum, d) => sum + d.income, 0);
  const totalExpense = data.reduce((sum, d) => sum + d.expense, 0);
  const balance = totalIncome - totalExpense;

  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  return (
    <div className="min-h-screen bg-ivory py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* 💰 タイトルと新規登録 */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-4">
          <h1 className="text-3xl font-bold text-navy mb-2 sm:mb-0">📊 ダッシュボード</h1>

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
        </div>

        {/* 💰 Summary Cards */}
        <SummaryCards
          income={totalIncome}
          expense={totalExpense}
          balance={balance}
        />

        {/* 📈 月別チャート */}
        <div className="bg-mist rounded-2xl shadow-md p-6">
          <MonthlyChart />
        </div>

        {/* 🗓 カレンダー */}
        <div className="bg-lavender rounded-2xl shadow-md p-6 text-ivory">
          <h2 className="text-lg font-semibold mb-3">🗓 カレンダー</h2>
          <Calendar
            className="w-full bg-lavender text-ivory rounded-xl p-2"
            value={selectedDate}
            onChange={(value) => setSelectedDate(value as Date)}
            locale="ja-JP"
          />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
