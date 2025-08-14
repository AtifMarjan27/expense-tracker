import React from 'react';
import { LuArrowRight } from 'react-icons/lu';

function CardHeader({ type }) {
  return (
    <div className="flex items-center justify-between mb-10 px-3">
      <p className="text-sm font-bold text-gray-800">{type}</p>

      <button
        className="flex items-center gap-2
         bg-gray-100 text-gray-800 text-[12px] font-semibold
         px-2 py-1 box-border rounded-lg shadow hover:bg-gray-200
          hover:text-black transition-all duration-200
          cursor-pointer"
      >
        See All
        <LuArrowRight className="text-[12px] font-semibold" />
      </button>
    </div>
  );
}

export default CardHeader;
