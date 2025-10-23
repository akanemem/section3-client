// src/components/SummaryCards.tsx

import React from "react";

type Props = {
  income: number;
  expense: number;
  balance: number;
};

const SummaryCards = ({ income, expense, balance }: Props) => {
  return (
    <div className="w-full max-w-5xl mx-auto mb-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {/* 💰 入金 */}
        <div className="bg-mist text-navy p-5 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
          <h3 className="font-semibold text-lg mb-1">💰 入金</h3>
          <p className="text-3xl font-bold">¥{income.toLocaleString()}</p>
        </div>

        {/* 💸 出金 */}
        <div className="bg-lavender text-ivory p-5 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
          <h3 className="font-semibold text-lg mb-1">💸 出金</h3>
          <p className="text-3xl font-bold">¥{expense.toLocaleString()}</p>
        </div>

        {/* 📊 残高 */}
        <div className="bg-navy text-ivory p-5 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
          <h3 className="font-semibold text-lg mb-1">📊 残高</h3>
          <p className="text-3xl font-bold">¥{balance.toLocaleString()}</p>
        </div>
      </div>
    </div>
  );
};

export default SummaryCards;
