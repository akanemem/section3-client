// src/components/TransactionEdit.tsx

import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import TransactionFormBase from "../components/TransactionFormBase";
import type { Transaction } from "../types/Transaction";


const TransactionEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState<Transaction | null>(null);

  useEffect(() => {
    fetch(`http://localhost:4000/transactions/${id}`)
      .then(res => res.json())
      .then(setData);
  }, [id]);

  const handleUpdate = async (updated: Transaction) => {
    await fetch(`http://localhost:4000/transactions/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updated),
    });
    navigate("/report");
  };

  if (!data) return <p>読み込み中...</p>;

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">編集</h1>
      <TransactionFormBase
        initialData={data}
        onSubmit={handleUpdate}
        buttonLabel="更新"
        successMessage="更新しました"
      />
    </div>
  );
};

export default TransactionEdit;
