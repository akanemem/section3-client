import React, { useState, useEffect } from "react";
import { TextField, Button, MenuItem, Snackbar } from "@mui/material";
import DatePicker from "react-datepicker";
import { ja } from "date-fns/locale";
import "react-datepicker/dist/react-datepicker.css";
import type { Transaction } from "../types/Transaction";

type Props = {
  initialData?: Transaction;
  onSubmit: (data: Transaction) => Promise<void>;
  buttonLabel: string;
  successMessage: string;
};

const TransactionFormBase = ({
  initialData,
  onSubmit,
  buttonLabel,
  successMessage,
}: Props) => {
  const [formData, setFormData] = useState<Omit<Transaction, "date"> & { date: Date }>(
    initialData
      ? { ...initialData, date: new Date(initialData.date) }
      : {
          type: "income",
          category: "",
          desc: "",
          amount: 0,
          date: new Date(),
        }
  );

  const [loading, setLoading] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (initialData) {
      setFormData({ ...initialData, date: new Date(initialData.date) });
    }
  }, [initialData]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "amount" ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.desc || !formData.amount || !formData.date || !formData.category) {
      setError("すべての項目を入力してください。");
      return;
    }
    setError(null);
    setLoading(true);
    try {
      await onSubmit({
        ...formData,
        date: formData.date.toISOString().split("T")[0],
      });
      setSnackbarOpen(true);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow rounded-lg p-6 max-w-md space-y-4"
    >
      {/* タイプ */}
      <TextField
        select
        label="タイプ"
        name="type"
        value={formData.type}
        onChange={handleChange}
        fullWidth
      >
        <MenuItem value="income">入金</MenuItem>
        <MenuItem value="expense">出金</MenuItem>
      </TextField>

      {/* カテゴリ */}
      <TextField
        select
        label="カテゴリ"
        name="category"
        value={formData.category}
        onChange={handleChange}
        fullWidth
        required
      >
        {formData.type === "income"
          ? [
              <MenuItem key="給与" value="給与">給与</MenuItem>,
              <MenuItem key="賞与" value="賞与">賞与</MenuItem>,
              <MenuItem key="その他-in" value="その他">その他</MenuItem>,
            ]
          : [
              <MenuItem key="食費" value="食費">食費</MenuItem>,
              <MenuItem key="交通費" value="交通費">交通費</MenuItem>,
              <MenuItem key="光熱費" value="光熱費">光熱費</MenuItem>,
              <MenuItem key="娯楽費" value="娯楽費">娯楽費</MenuItem>,
              <MenuItem key="その他-out" value="その他">その他</MenuItem>,
            ]}
      </TextField>

      {/* 内容 */}
      <TextField
        label="内容"
        name="desc"
        value={formData.desc}
        onChange={handleChange}
        fullWidth
        required
      />

      {/* 金額 */}
      <TextField
        label="金額"
        name="amount"
        type="number"
        value={formData.amount || ""}
        onChange={handleChange}
        fullWidth
        required
        inputProps={{ min: 1 }}
      />

      {/* 日付 */}
      <div>
  <label className="block text-sm font-medium mb-1 text-pink-600">日付</label>
  <DatePicker
    selected={formData.date}
    onChange={(date: Date | null) => {
      if (date) setFormData((prev) => ({ ...prev, date }));
    }}
    dateFormat="yyyy/MM/dd"
    locale={ja}
    className="w-full rounded-xl border border-pink-300 p-2 text-pink-600 shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-400"
  />
</div>

      {/* エラー表示 */}
      {error && <p className="text-red-500 text-sm">{error}</p>}

      {/* 送信ボタン */}
      <Button
        variant="contained"
        color="primary"
        type="submit"
        fullWidth
        disabled={loading}
      >
        {loading ? "送信中..." : buttonLabel}
      </Button>

      {/* 成功メッセージ */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={2000}
        onClose={() => setSnackbarOpen(false)}
        message={successMessage}
      />
    </form>
  );
};

export default TransactionFormBase;
