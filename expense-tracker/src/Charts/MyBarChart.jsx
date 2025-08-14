import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import CustomTooltip from '../utils/CustomTooltip';
import formatDate from '../utils/formatDate';


const COLORS = ['#3B82F6', '#C7D2FE']; 


const MyBarChart = ({ data, component,color }) => {
  const Data = data.map((item) => ({
    amount: item.amount,
    value: item.amount,
    category: item.category,
    emoji: item.emoji,
    fullDate: formatDate(item.date)
  }));



  return (
    <div className="w-full h-auto bg-white shadow-md shadow-gray-200 rounded-xl p-6">
     {component}
      <ResponsiveContainer width="100%" height={300}>
        <BarChart
          data={Data}
          margin={{ top: 10, right: 20, left: 0, bottom: 20 }}
        >
          <XAxis dataKey="emoji" textAnchor="end" height={60} />

        <YAxis
       tick={{
       fontSize: 12,

          fontWeight: 'bold', 
          fill: '#121213ff', 
  }}
/>

          <Tooltip content={<CustomTooltip  color={color}/>} />
          <Bar dataKey="value">
            {Data.map((_, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MyBarChart;
