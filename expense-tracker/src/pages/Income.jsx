import MyBarChart from "../Charts/MyBarChart";
import React, { useEffect, useState } from "react";

import ReusableForm from "../components/ReusableForm";
import DataCard from "../Card/DataCard";
import ChartCard from "../Card/ChartCard";
import { IncomeAPI } from "../api/api";

function Income() {
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [formData, setFormData] = useState({
    emoji: "",
    date: "",
    amount: "",
    outsource: "",
  });

  const [expenseData, setExpenseData] = useState([]);

  const toggleForm = () => {
    console.log("Toggling form. Current state:", isFormVisible);
    setIsFormVisible(!isFormVisible);
    setFormData({ emoji: "", date: "", amount: "", outsource: "" });
  };

  const handleChange = (e) => {
    console.log(`Form field changed: ${e.target.name} = ${e.target.value}`);
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleEmojiChange = (emoji) => {
    console.log("Emoji selected:", emoji);
    setFormData({ ...formData, emoji });
  };

 const fetchIncome = async () => {
   try {
     const data = await IncomeAPI.getAll();
     setExpenseData(data);
   } catch (err) {
     console.error(err);
   }
 };

 useEffect(() => {
   fetchIncome();
 }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await IncomeAPI.create({
        emoji: formData.emoji,
        date: formData.date,
        amount: formData.amount,
        outsource: formData.outsource,
      });
      alert(data.message);
      toggleForm();
      fetchIncome();
    } catch (err) {
      console.error(err);
    }
  };

   const handleDelete = async (id) => {
     try {
       await IncomeAPI.delete(id);
       alert("Income deleted successfully");
       fetchIncome(); // refresh list after deletion
     } catch (err) {
       console.error(err);
       alert("Failed to delete income");
     }
   };

  return (
    <div className="p-4 max-w-7xl mx-auto mt-20">
      <div className="w-full h-[300px]">
        <MyBarChart
          data={expenseData}
          color="text-green-600"
          component={<ChartCard toggleForm={toggleForm} />}
        />
      </div>

      {isFormVisible && (
        <div className="fixed inset-0 flex justify-center items-center z-50 p-4 backdrop-blur-sm bg-white/30">
          <ReusableForm
            title="Add New Expense"
            onSubmit={handleSubmit}
            formData={formData}
            onChange={handleChange}
            setIsFormVisible={setIsFormVisible}
            extraFieldLabel="outsource"
            extraFieldName="outsource"
            showEmoji={true}
            onEmojiChange={handleEmojiChange}
          />
        </div>
      )}

      <div className="w-full bg-white rounded-lg shadow p-4 box-border overflow-hidden mt-40">
        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-6">
          {expenseData.map((data, index) => (
            <DataCard
              key={`${data.date}-${index}`}
              name={data.category}
              emoji={data.emoji}
              date={data.date}
              price={data.amount}
              type={data.type}
              onDelete={() => handleDelete(data._id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Income;
