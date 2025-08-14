import React from "react";
import {
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";
import CustomTooltip from "../utils/CustomTooltip";
import formatDate from "../utils/formatDate";

const ExpensesLineChart = ({ data,color }) => {
  const formattedData = data.map((item) => ({
    amount: item.amount,
    category: item.category,
    emoji: item.emoji,
    dateLabel: formatDate(item.date)
   
  }));

  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={formattedData}>
        <defs>
          <linearGradient id="colorGreen" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.4} />
            <stop offset="95%" stopColor="#C7D2FE" stopOpacity={0} />
          </linearGradient>
        </defs>

        <XAxis
          dataKey="emoji"
          axisLine={false}
          tickLine={false}
          tick={{
            fontSize: 12,
            fontWeight: "bold",
            fill: "#121213ff",
          }}
        />
        <YAxis
          axisLine={false}
          tickLine={false}
          tick={{
            fontSize: 12,
            fontWeight: "bold",
            fill: "#121213ff",
          }}
        />

        <Tooltip content={<CustomTooltip color={color} />} />

        <Line
          type="monotone"
          dataKey="amount"
          stroke="#3B82F6"
          strokeWidth={2}
        />

        <Area
          type="monotone"
          dataKey="amount"
          stroke="none"
          fill="url(#colorGreen)"
          fillOpacity={1}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
};

export default ExpensesLineChart;
