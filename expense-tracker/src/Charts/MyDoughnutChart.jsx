import React from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const COLORS = [
 
  "#2563EB", // Total Balance (blue)
  "#DC2626", // Total Expenses (red)
  "#059669", // Total Income (green)


  "#2563EB", // blue-600 (deep blue)
  "#818CF8", // indigo-400 (light contrast)
  "#1E40AF", // blue-800 (rich navy)
];

const MyDoughnutChart = ({ data, type }) => {
  let chartData = [];
  let centerTitle = "";
  let centerValue = 0;


  if (type === "totals") {
    chartData = [
      { name: "Income", value: data?.totalIncome || 0 },
      { name: "Expense", value: data?.totalExpense || 0 },
      { name: "Balance", value: data?.totalBalance || 0 },
    ];
    centerTitle = "Financial Overview";
    centerValue = data?.totalBalance || 0;
  }

  
  if (type === "last60DaysIncome") {
    const grouped = {};
    data?.forEach((item) => {
      const key = item.outsource || "Unknown";
      grouped[key] = (grouped[key] || 0) + item.amount;
    });

    chartData = Object.entries(grouped).map(([name, value]) => ({
      name,
      value,
    }));

    centerTitle = "Last 60 Days Income";
    centerValue = chartData.reduce((sum, item) => sum + item.value, 0);
  }

  const renderCenterText = () => (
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
        {centerTitle}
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
        ${centerValue.toLocaleString()}
      </text>
    </>
  );


  const renderLegend = () => (
    <div className="flex flex-wrap justify-center gap-4 mt-4">
      {chartData.map((entry, index) => (
        <div key={index} className="flex items-center gap-2">
          <span
            className="inline-block w-3 h-3 rounded-full"
            style={{ backgroundColor: COLORS[index % COLORS.length] }}
          ></span>
          <span className="text-[12px] font-bold text-gray-700">{entry.name}</span>
        </div>
      ))}
    </div>
  );

  return (
    <div className="w-full bg-white shadow-md shadow-gray-200 rounded-xl p-6">
      <h3 className="text-sm font-bold text-[#1A202C] mb-4">
        {centerTitle}
      </h3>
      <ResponsiveContainer width="100%" height={400}>
        <PieChart>
          {renderCenterText()}
          <Pie
            data={chartData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={130}
            innerRadius={100}
            label={false}
          >
            {chartData.map((entry, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
      {renderLegend()}
    </div>
  );
};

export default MyDoughnutChart;
