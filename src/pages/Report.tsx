import React, { useEffect, useState, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button, CircularProgress } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

type Transaction = {
  id: number;
  type: "income" | "expense";
  desc: string;
  amount: number;
  date: string;
};

const Report = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  // 🔹 一覧データ取得（useCallback でメモ化）
  const fetchData = useCallback(async () => {
    try {
      const res = await fetch("http://localhost:4000/transactions");
      if (!res.ok) throw new Error("データ取得に失敗しました");
      const data = await res.json();
      setTransactions(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // 初回ロード
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // ✅ 追加：更新イベントで再フェッチ
  useEffect(() => {
    const handleUpdate = () => fetchData();
    window.addEventListener("transactions:updated", handleUpdate);
    return () => window.removeEventListener("transactions:updated", handleUpdate);
  }, [fetchData]);

  if (loading)
    return (
      <div className="p-6 flex justify-center">
        <CircularProgress />
      </div>
    );

  if (error) return <p className="text-red-500 p-6">エラー: {error}</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6 text-gray-700">📊 入出金一覧</h1>

      {/* 新規登録ボタン */}
      <div className="mb-4">
        <Link to="/form">
          <Button variant="contained" color="primary">
            ＋ 新規登録
          </Button>
        </Link>
      </div>

      {/* 一覧テーブル */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <table className="min-w-full border-collapse">
          <thead className="bg-gray-100">
            <tr>
              <th className="py-2 px-4 text-left text-sm font-semibold">日付</th>
              <th className="py-2 px-4 text-left text-sm font-semibold">内容</th>
              <th className="py-2 px-4 text-right text-sm font-semibold">金額</th>
              <th className="py-2 px-4 text-center text-sm font-semibold">操作</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((t) => (
              <tr key={t.id} className="border-t hover:bg-gray-50 transition">
                <td className="py-2 px-4 text-gray-600">{t.date}</td>
                <td className="py-2 px-4 text-gray-800 font-medium">
                  <Link
                    to={`/report/${t.id}`}
                    className="hover:underline text-blue-600"
                  >
                    {t.desc}
                  </Link>
                </td>
                <td
                  className={`py-2 px-4 text-right font-bold ${
                    t.type === "income" ? "text-green-600" : "text-red-500"
                  }`}
                >
                  {t.type === "income" ? "+" : "-"}¥
                  {t.amount.toLocaleString()}
                </td>

                {/* ✏️ 編集ボタン・削除ボタン */}
                <td className="py-2 px-4 text-center">
                  <Button
                    variant="outlined"
                    color="primary"
                    size="small"
                    startIcon={<EditIcon />}
                    onClick={() => navigate(`/report/${t.id}/edit`)}
                    sx={{ mr: 1 }}
                  >
                    編集
                  </Button>

                  <Button
                    variant="outlined"
                    color="error"
                    size="small"
                    startIcon={<DeleteIcon />}
                    onClick={() => navigate(`/report/${t.id}`)} // 削除確認ページへ
                  >
                    削除
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Report;
