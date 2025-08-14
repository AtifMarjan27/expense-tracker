import React from "react";

import Incomecard from "./Incomecard";
import formatDate from "../utils/formatDate";
import getTransactionStyle from "../utils/getTransactionStyle";

function TransictionCard({ emoji, name, date, price, type }) {
   const {textColor,Icon,sign} = getTransactionStyle(type)


  
  return (
    <div className="flex items-center justify-between mb-6 px-3">
      <div className="flex items-center gap-4">
        <div className="bg-gray-200 h-8 w-8 flex items-center justify-center rounded-full text-sm">
          {emoji}
        </div>
        <div>
          <div className="text-black text-[12px] font-bold">{name}</div>
          <div className="text-gray-600 text-[12px] font-semibold">
            {formatDate(date)}
          </div>
        </div>
      </div>
      <Incomecard
        textColor={textColor}
        price={price}
        Icon={Icon}
        sign={sign}
      />
    </div>
  );
}

export default TransictionCard;
