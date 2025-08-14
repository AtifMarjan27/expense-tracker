import React, { useState } from "react";
import EmojiPicker from "emoji-picker-react";
import { FaRegSmile } from "react-icons/fa";
import { IoClose } from "react-icons/io5";

const ReusableForm = ({
  title,
  onSubmit,
  formData,
  onChange,
  extraFieldLabel,
  extraFieldName,
  showEmoji,
  onEmojiChange,
  setIsFormVisible,
}) => {
  const [isEmojiPickerOpen, setIsEmojiPickerOpen] = useState(false);

  const handleEmojiClick = (emojiData) => {
    onEmojiChange(emojiData.emoji);
    setIsEmojiPickerOpen(false);
  };

  return (
    <form
      onSubmit={onSubmit}
      className="relative space-y-4 p-4 bg-white shadow-lg w-full max-w-sm border border-gray-200"
      style={{
        borderRadius: "12px",
      }}
    >
      {/* Close Button */}
      <button
        type="button"
        onClick={() => setIsFormVisible(false)}
        className="absolute top-3 right-3 text-gray-400 hover:text-red-500 transition"
      >
        <IoClose size={20} />
      </button>

      {/* Title */}
      <h2 className="text-lg font-bold text-gray-800 text-center">{title}</h2>

      {/* Emoji Picker */}
      {showEmoji && (
        <div className="relative">
          <label className="block text-xs font-medium text-gray-600 mb-1">
            Icon
          </label>
          <button
            type="button"
            onClick={() => setIsEmojiPickerOpen(!isEmojiPickerOpen)}
            className="flex items-center gap-1 text-lg bg-gray-50 hover:bg-gray-100 px-2 py-1 rounded-md border border-gray-300"
          >
            {formData.emoji ? (
              <span className="text-lg">{formData.emoji}</span>
            ) : (
              <FaRegSmile className="text-gray-500" />
            )}
            <span className="text-xs text-gray-500">
              {formData.emoji ? "Change" : "Select"}
            </span>
          </button>

          {isEmojiPickerOpen && (
            <div className="absolute z-50 mt-1 shadow-md border border-gray-200 rounded-md bg-white">
              <EmojiPicker
                onEmojiClick={handleEmojiClick}
                autoFocusSearch={false}
                width={260}
              />
            </div>
          )}
        </div>
      )}

      {/* Extra Field */}
      <div>
        <label className="block text-xs font-medium text-gray-600 mb-1">
          {extraFieldLabel}
        </label>
        <input
          type="text"
          name={extraFieldName}
          value={formData[extraFieldName]}
          onChange={onChange}
          placeholder={`e.g., ${extraFieldLabel}`}
          className="w-full p-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-green-400"
          required
        />
      </div>

      {/* Amount */}
      <div>
        <label className="block text-xs font-medium text-gray-600 mb-1">
          Amount (PKR)
        </label>
        <input
          type="number"
          name="amount"
          value={formData.amount}
          onChange={onChange}
          placeholder="e.g., 1000"
          className="w-full p-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-green-400"
          required
        />
      </div>

      {/* Date */}
      <div>
        <label className="block text-xs font-medium text-gray-600 mb-1">
          Date
        </label>
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={onChange}
          className="w-full p-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-green-400"
          required
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-2 rounded-md text-sm font-medium shadow hover:opacity-90 transition"
      >
        Submit
      </button>
    </form>
  );
};

export default ReusableForm;
