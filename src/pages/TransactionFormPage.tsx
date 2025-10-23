// src/pages/TransactionFormPage.tsx
import React from "react";
import TransactionFormBase from "../components/TransactionFormBase";
import type { Transaction } from "../types/Transaction";
import { useNavigate } from "react-router-dom";

const TransactionFormPage = () => {
  const navigate = useNavigate();

  const handleCreate = async (data: Transaction) => {
    await fetch("http://localhost:4000/transactions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    // 登録成功時：イベントを送信して他ページ更新
    window.dispatchEvent(new Event("transactions:updated"));

    navigate("/report");
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">新規登録</h1>
      <TransactionFormBase
        onSubmit={handleCreate}
        buttonLabel="登録"
        successMessage="登録しました"
      />
    </div>
  );
};

export default TransactionFormPage;
