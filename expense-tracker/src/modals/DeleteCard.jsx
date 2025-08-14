import React from 'react';
import { LuX } from 'react-icons/lu';

function DeleteCard({ onConfirm, onCancel }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg max-w-md mx-auto">
      <div className="flex items-center justify-between mb-4 border-b border-b-gray-200 py-2">
        <h2 className="text-md font-bold text-black">Delete Income</h2>
        <button
          className="text-gray-500 hover:text-red-600 transition duration-200 cursor-pointer"
          onClick={onCancel}
        >
          <LuX size={20} />
        </button>
      </div>
      <p className="text-gray-700 text-sm font-bold mb-6">
        Are you sure you want to delete this income?
      </p>
      <div className="flex justify-end">
        <button
          className="bg-red-500 text-white py-2 px-4 cursor-pointer text-sm font-semibold rounded-lg hover:bg-red-600 transition duration-200"
          onClick={onConfirm}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default DeleteCard;
