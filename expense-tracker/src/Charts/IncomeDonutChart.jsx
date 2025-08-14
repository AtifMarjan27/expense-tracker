import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer
} from "recharts";

// Income data
const incomeData = [
  { name: "Salary", value: 80000, emoji: "💼" },
  { name: "Freelancing", value: 25000, emoji: "🧑‍💻" },
  { name: "Graphic Designing", value: 15000, emoji: "🎨" },
  { name: "App Development", value: 40000, emoji: "📱" },
];

// Palette from your theme
const COLORS = ['#10B981', '#0284C7', '#F59E0B', '#7C3AED'];

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const { name, value, emoji } = payload[0].payload;
    return (
      <div className="bg-white border border-gray-200 px-3 py-2 rounded shadow text-sm">
        <p>{emoji} {name}</p>
        <p>Income: PKR {value.toLocaleString()}</p>
      </div>
    );
  }
  return null;
};

const renderCenterText = () => {
  const total = incomeData.reduce((sum, item) => sum + item.value, 0);
  return (
    <>
      <text
        x="50%"
        y="45%"
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize="13"
        fontWeight="600"
        fill="#2D3748"
      >
        Total Income
      </text>
      <text
        x="50%"
        y="53%"
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize="15"
        fontWeight="bold"
        fill="#1A202C"
      >
        PKR {total.toLocaleString()}
      </text>
    </>
  );
};

const renderLegend = () => (
  <div className="flex flex-wrap justify-center gap-4 mt-4">
    {incomeData.map((entry, index) => (
      <div key={index} className="flex items-center gap-2">
        <span
          className="inline-block w-3 h-3 rounded-full"
          style={{ backgroundColor: COLORS[index % COLORS.length] }}
        ></span>
        <span className="text-sm text-gray-700">{entry.name}</span>
      </div>
    ))}
  </div>
);

const IncomeDonutChart = () => {
  return (
    <div className="w-full bg-[#F9FAFB] shadow-md shadow-gray-200 rounded-xl p-6">
      <h3 className="text-base font-semibold text-[#1A202C] mb-4">
        Income Breakdown (Last 60 Days)
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          {renderCenterText()}
          <Pie
            data={incomeData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={110}
            innerRadius={80}
            label={false}
            isAnimationActive={false}
          >
            {incomeData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>
      {renderLegend()}
    </div>
  );
};

export default IncomeDonutChart;
