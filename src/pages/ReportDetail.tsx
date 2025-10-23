import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Snackbar,
} from "@mui/material";

// 🔹 取引データ型
type Transaction = {
  id: number;
  type: "income" | "expense";
  desc: string;
  amount: number;
  date: string;
};

// 🔹 削除確認ダイアログ（再利用可能コンポーネント）
const ConfirmDeleteDialog = ({
  open,
  onClose,
  onConfirm,
  itemDesc,
}: {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  itemDesc: string;
}) => (
  <Dialog open={open} onClose={onClose}>
    <DialogTitle>削除の確認</DialogTitle>
    <DialogContent>
      <DialogContentText>
        「{itemDesc}」を削除しますか？  
        この操作は元に戻せません。
      </DialogContentText>
    </DialogContent>
    <DialogActions>
      <Button onClick={onClose}>キャンセル</Button>
      <Button onClick={onConfirm} color="error" variant="contained">
        削除する
      </Button>
    </DialogActions>
  </Dialog>
);

const ReportDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // 🔹 ステート管理
  const [transaction, setTransaction] = useState<Transaction | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  // 🔹 データ取得
  useEffect(() => {
    const fetchTransaction = async () => {
      try {
        const res = await fetch(`http://localhost:4000/transactions/${id}`);
        if (!res.ok) throw new Error("データが見つかりません");
        const data = await res.json();
        setTransaction(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchTransaction();
  }, [id]);

  // 🔹 削除処理
  const handleDelete = async () => {
    try {
      const res = await fetch(`http://localhost:4000/transactions/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("削除に失敗しました");

      setDialogOpen(false);
      setSnackbarOpen(true);

          window.dispatchEvent(new Event("transactions:updated"));

      // 2秒後に一覧へ戻る
      setTimeout(() => navigate("/report"), 2000);
    } catch (err: any) {
      setError(err.message);
    }
  };

  // 🔹 エラーハンドリング
  if (loading) return <p className="text-gray-500 p-6">読み込み中...</p>;
  if (error) return <p className="text-red-500 p-6">エラー: {error}</p>;
  if (!transaction)
    return <p className="text-gray-500 p-6">データがありません。</p>;

  return (
    <div className="p-6">
      {/* タイトル */}
      <h1 className="text-2xl font-bold mb-6 text-blue-700">📄 詳細ページ</h1>

      {/* データ表示カード */}
      <div className="bg-white shadow rounded-lg p-6 max-w-md">
        <p className="text-gray-500 text-sm mb-2">ID: {transaction.id}</p>
        <p className="text-xl font-bold mb-2">{transaction.desc}</p>
        <p className="text-gray-600 mb-2">{transaction.date}</p>
        <p
          className={`text-2xl font-bold ${
            transaction.type === "income" ? "text-green-600" : "text-red-500"
          }`}
        >
          {transaction.type === "income" ? "+" : "-"}¥
          {transaction.amount.toLocaleString()}
        </p>
      </div>

      {/* ボタンエリア */}
      <div className="mt-6 flex gap-4">
        <Button
          variant="contained"
          color="error"
          onClick={() => setDialogOpen(true)}
        >
          削除する
        </Button>

        <Link
          to="/report"
          className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold flex items-center"
        >
          ← 一覧に戻る
        </Link>
      </div>

      {/* 🔹 削除確認ダイアログ */}
      <ConfirmDeleteDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onConfirm={handleDelete}
        itemDesc={transaction.desc}
      />

      {/* 🔹 削除完了通知 */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={2000}
        onClose={() => setSnackbarOpen(false)}
        message="削除しました"
      />
    </div>
  );
};

export default ReportDetail;