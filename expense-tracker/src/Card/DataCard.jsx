import { useState } from 'react';

import { MdDelete } from 'react-icons/md';
import Incomecard from './Incomecard';
import DeleteCard from '../modals/DeleteCard';
import formatDate from '../utils/formatDate';
import getTransactionStyle from '../utils/getTransactionStyle';

function DataCard({ name, emoji, date, type, price, onDelete }) {
  const [showConfirm, setShowConfirm] = useState(false);
      const {textColor, Icon, sign} = getTransactionStyle(type)

  return (
    <>
      <div className="group flex items-center justify-between mb-0 cursor-pointer hover:bg-gray-200 rounded-lg p-2">
        <div className="flex items-center gap-2">
          <div className="bg-gray-200 h-8 w-8 flex items-center justify-center rounded-full text-sm">
            {emoji}
          </div>
          <div>
            <div className="text-black text-[12px] font-bold">{name}</div>
            <div className="text-gray-600 text-[12px] font-semibold">
              {formatDate(date)}
            </div>
          </div>

          <MdDelete
            className="text-gray-500 group-hover:block hidden hover:text-red-600"
            size={20}
            onClick={() => setShowConfirm(true)}
          />
        </div>

        <Incomecard
          textColor={textColor}
          price={price}
          Icon={Icon}
          sign={sign}
        />
      </div>

      {showConfirm && (
        <div className="fixed top-0 left-0 w-full h-full backdrop-blur-sm bg-white/10 flex items-center justify-center z-50">
          <DeleteCard
            onConfirm={() => {
              onDelete();
              setShowConfirm(false);
            }}
            onCancel={() => setShowConfirm(false)}
          />
        </div>
      )}
    </>
  );
}

export default DataCard;
