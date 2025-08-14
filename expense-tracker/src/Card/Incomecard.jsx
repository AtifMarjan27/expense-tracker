import React from 'react'

function Incomecard({ textColor,Icon,sign, price }){
  return (
    <div
      className={`flex items-center justify-center gap-1 py-1 w-20 rounded-md font-bold box-border 
      ${textColor}`}
    >
      <p className="text-[10px]">
        {sign}${price}
      </p>
      <p>
        <Icon className="w-3 h-3 font-bold" />
      </p>
    </div>
  );
}

export default Incomecard
