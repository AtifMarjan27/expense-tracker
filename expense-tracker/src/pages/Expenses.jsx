import React, { useState ,useEffect} from 'react';
import { LuPlus } from 'react-icons/lu';
import ExpensesLineChart from '../Charts/ExpensesLineChart';
import ReusableForm from '../components/ReusableForm';
import DataCard from '../Card/DataCard';
import { ExpenseAPI } from '../api/api';

function Expenses() {
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [formData, setFormData] = useState({
    emoji: '',
    category: '',
    amount: '',
    date: '',
  });

 
  const [expenseData, setExpenseData] = useState([]);

  const toggleForm = () => {
    setIsFormVisible(!isFormVisible);
    setFormData({ emoji: '', category: '', amount: '', date: '' });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleEmojiChange = (emoji) => {
    setFormData({ ...formData, emoji });
  };

 const fetchExpense = async () => {
   try {
     const data = await ExpenseAPI.getAll();
     setExpenseData(data);
   } catch (err) {
     console.error(err);
   }
 };

 useEffect(() => {
   fetchExpense();
 }, []);


     const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await ExpenseAPI.create({
        emoji: formData.emoji,
        date: formData.date,
        amount: formData.amount,
        category: formData.category,
      });
      alert(data.message);
      toggleForm();
      fetchExpense();
    } catch (err) {
      console.error(err);
    }
  };

 
const handleDelete = async (id) => {
     try {
       await ExpenseAPI.delete(id);
       alert("Income deleted successfully");
       fetchExpense(); // refresh list after deletion
     } catch (err) {
       console.error(err);
       alert("Failed to delete income");
     }
   };



  return (
    <div className="p-4 max-w-7xl mx-auto mt-20">
     
      <div className="w-full bg-white rounded-lg shadow p-10 box-border overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
          <div>
            <p className="text-[15px] font-bold">Expense Overview</p>
            <p className="text-[12px] font-semibold text-gray-600">
              Monitor your monthly expenses by category like dining, travel, and more.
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
           
            <span>Add Expenses</span>
          </div>
        </div>

        <div className="w-full h-[250px]">
          <ExpensesLineChart
          color="text-red-600"
          data={expenseData} />
        </div>
      </div>

   
      {isFormVisible && (
        <div className="fixed inset-0 flex justify-center items-center z-50 p-4 backdrop-blur-sm bg-white/30">
          <ReusableForm
            title="Add New Expense"
            onSubmit={handleSubmit}
            formData={formData}
            onChange={handleChange}
            extraFieldLabel="Category"
            extraFieldName="category"
            showEmoji={true}
            setIsFormVisible={setIsFormVisible}
            onEmojiChange={handleEmojiChange}
          />
        </div>
      )}

     
      <div className="w-full bg-white rounded-lg shadow p-4 box-border overflow-hidden mt-10">
        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-6">
          {expenseData.map((data) => (
            <DataCard
              key={data._id}
              name={data.category}
              emoji={data.emoji}
              date={data.date}
              price={data.amount}
              type={data.type}
              onDelete={()=>handleDelete(data._id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Expenses;
