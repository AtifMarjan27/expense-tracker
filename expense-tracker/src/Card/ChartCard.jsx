import React from 'react'
import { LuPlus } from "react-icons/lu";
function ChartCard({ toggleForm }) {
  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
      <div>
        <p className="text-[15px] font-bold">Income Overview</p>
        <p className="text-[12px] font-semibold text-gray-600">
          Monitor your monthly expenses by category like dining, travel, and
          more.
        </p>
      </div>
      <div
        className="flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 to-indigo-600 
        hover:bg-gradient-to-r from-blue-500 to-indigo-600 
        text-white
             text-[13px] font-semibold py-2 px-4 rounded-lg cursor-pointer
              transition-all duration-200 shadow-md self-start md:self-auto
               border border-indigo-600"
        onClick={toggleForm}
      >
        
        <span>Add Income</span>
      </div>
    </div>
  );
}

export default ChartCard