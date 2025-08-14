import React from "react";

  const CustomTooltip = ({ active, payload,color }) => {
    if (active && payload && payload.length > 0) {
      const { amount, fullDate, category,emoji } = payload[0].payload;
      return (
        <div className="bg-white p-2 border border-gray-300 rounded shadow">
          <p className="text-[10px] font-bold">{fullDate}</p>
          <p className="text-[12px] font-bold">{category}</p>
           <p className="text-[12px] font-bold">{emoji}</p>
          <p className={`text-[10px] font-bold ${color}`}>${amount}</p>
        </div>
      );
    }
    return null;
  };

export default CustomTooltip;
