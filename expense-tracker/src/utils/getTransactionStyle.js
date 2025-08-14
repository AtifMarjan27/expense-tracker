import { LuTrendingUp, LuTrendingDown } from "react-icons/lu";

export default function getTransactionStyle(type) {
  const isIncome = type === "income";

  return {
    textColor: isIncome
      ? "bg-green-50 text-green-600"
      : "bg-red-50 text-red-600",
    Icon: isIncome ? LuTrendingUp : LuTrendingDown,
    sign: isIncome ? "+" : "−",
  };
}
