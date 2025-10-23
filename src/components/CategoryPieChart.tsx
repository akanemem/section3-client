// src/components/CategoryPieChart.tsx

import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";
import type { PieLabelRenderProps } from "recharts"; // ✅ 型専用 import
import type { CategorySummary } from "../utils/dataTransform";

type Props = {
  data: CategorySummary[];
  type: "income" | "expense";
};

const COLORS_EXPENSE = ["#EF4444", "#F87171", "#DC2626", "#B91C1C", "#991B1B"];
const COLORS_INCOME = ["#10B981", "#34D399", "#059669", "#047857", "#065F46"];

const CategoryPieChart: React.FC<Props> = ({ data, type }) => {
  const COLORS = type === "income" ? COLORS_INCOME : COLORS_EXPENSE;
  const total = data.reduce((sum, d) => sum + d.value, 0);

  const renderLabel = (props: PieLabelRenderProps) => {
    const { name, value } = props;
    if (typeof name !== "string" || typeof value !== "number" || total === 0) return "";
    const percent = ((value / total) * 100).toFixed(1);
    return `${name} (${percent}%)`;
  };

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="category"
          cx="50%"
          cy="50%"
          outerRadius={100}
          label={renderLabel}
        >
          {data.map((_, index) => (
  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
))}

        </Pie>
        <Tooltip formatter={(value: number) => [`¥${value.toLocaleString()}`, "金額"]} />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
};

export default CategoryPieChart;
