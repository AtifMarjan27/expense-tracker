import Expenses from "../model/expenses.js";
import Income from "../model/income.js";
import mongoose from "mongoose";


export async function AddExpense(req, res) {
  try {
    const { emoji, date, amount, category } = req.body;

    if (!emoji || !date || !amount || !category) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newExpenses = new Expenses({
      userId: req.user.id, 
      emoji,
      date,
      amount,
      category,
    });

    await newExpenses.save();

    res.status(201).json({ message: "Expense added successfully" });
  } catch (error) {
    console.error("Error adding expense:", error);
    res.status(500).json({ message: "Server error" });
  }
}

// Get All Expenses for Logged-in User
export async function getExpense(req, res) {
  try {
    const expenses = await Expenses.find({ userId: req.user.id }).sort({
      date: -1,
    });

    if (!expenses.length) {
      return res.status(404).json({ message: "No expenses found" });
    }

    return res.status(200).json(expenses);
  } catch (error) {
    console.error("Error fetching expenses:", error);
    res.status(500).json({ message: "Server error" });
  }
}

export async function deleteExpense(req, res) {
  try {
    const expenseId = req.params.id;
    const userId = new mongoose.Types.ObjectId(req.user.id);

   
    if (!mongoose.Types.ObjectId.isValid(expenseId)) {
      return res.status(400).json({ message: "Invalid income ID" });
    }

    
    const deletedIncome = await Expenses.findOneAndDelete({
      _id: expenseId,
      userId: userId,
    });

    if (!deletedIncome) {
      return res
        .status(404)
        .json({ message: "Income not found or not authorized" });
    }

    res.status(200).json({ message: "Income deleted successfully" });
  } catch (error) {
    console.error("Error deleting income:", error);
    res.status(500).json({ message: "Server error" });
  }
}



export async function Dashboard(req, res) {
    const userId = new mongoose.Types.ObjectId(req.user.id);
  try {
    const expense = await Expenses.aggregate([
      { $match: { userId } }, 
      {
        $facet: {
          totalExpense: [
            { $group: { _id: null, totalAmount: { $sum: "$amount" } } },
            { $project: { _id: 0, totalExpense: "$totalAmount" } },
          ],
          Last30DaysExpenses: [
            {
              $match: {
                type: "expense",
                date: { $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) },
              },
            },
            { $sort: { createdAt: -1 } },
            { $limit: 10 },
          ],
          RecentExpenses: [
            { $sort: { createdAt: -1 } },
            { $limit: 10 },
            {
              $project: {
                _id: 1,
                emoji: 1,
                amount: 1,
                category: 1,
                date: 1,
                type: 1,
              },
            },
          ],
          RecentExpenseTransiction: [
            { $sort: { createdAt: -1 } },
            { $limit: 5 },
            {
              $project: {
                _id: 1,
                date: 1,
                amount: 1,
                category: 1,
                emoji: 1,
                type: 1,
              },
            },
          ],
        },
      },
    ]);

    const income = await Income.aggregate([
      { $match: { userId } }, // filter by logged-in user
      {
        $facet: {
          totalIncome: [
            { $group: { _id: null, totalAmount: { $sum: "$amount" } } },
            { $project: { _id: 0, TotalIncome: "$totalAmount" } },
          ],
          RecentIncome: [
            { $sort: { createdAt: -1 } },
            { $limit: 10 },
            {
              $project: {
                _id: 1,
                emoji: 1,
                date: 1,
                outsource: 1,
                type: 1,
                amount: 1,
              },
            },
          ],
          Last60daysIncome: [
            {
              $match: {
                type: "income",
                date: { $gte: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000) },
              },
            },
            { $sort: { createdAt: -1 } },
            { $limit: 10 },
          ],
          RecentIncomeTransiction: [
            { $sort: { createdAt: -1 } },
            { $limit: 5 },
            {
              $project: {
                _id: 1,
                date: 1,
                amount: 1,
                category: "$outsource",
                emoji: 1,
                type: 1,
              },
            },
          ],
        },
      },
    ]);

    const totalIncome = income[0]?.totalIncome[0]?.TotalIncome || 0;
    const totalExpense = expense[0]?.totalExpense[0]?.totalExpense || 0;
    const totalBalance = totalIncome - totalExpense;

    const dashboardData = {
      totals: { totalIncome, totalExpense, totalBalance },
      recentTransactions: [
        ...(expense[0]?.RecentExpenseTransiction || []),
        ...(income[0]?.RecentIncomeTransiction || []),
      ].sort((a, b) => new Date(b.date) - new Date(a.date)),
      recentIncome: income[0]?.RecentIncome || [],
      recentExpenses: expense[0]?.RecentExpenses || [],
      last30DaysExpenses: expense[0]?.Last30DaysExpenses || [],
      last60DaysIncome: income[0]?.Last60daysIncome || [],
    };

    res.status(200).json(dashboardData);
  } catch (error) {
    console.error("Dashboard error:", error);
    res.status(500).json({ message: "Something went wrong", error });
  }
}

// Dashboard Data (Non-Aggregation)
export async function DashboardData(req, res) {
  try {
    const income = await Income.find({ userId: req.user.id });
    const expense = await Expenses.find({ userId: req.user.id });

    const totalIncome = income.reduce((sum, item) => sum + item.amount, 0);
    const totalExpense = expense.reduce((sum, item) => sum + item.amount, 0);
    const totalBalance = totalIncome - totalExpense;

    const result = { totalIncome, totalExpense, totalBalance };

    const RecentTransiction = [...income, ...expense]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 5);

    const last30Days = new Date();
    last30Days.setDate(last30Days.getDate() - 30);

    const recent30DaysExpenses = expense
      .filter((data) => new Date(data.date) >= last30Days)
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 5);

    const DashboardData = [
      {
        totals: result,
        recentTransactions: RecentTransiction,
        recent30DaysExpenses: recent30DaysExpenses,
      },
    ];

    res.json(DashboardData);
  } catch (error) {
    console.error("Error fetching dashboard data:", error);
    res.status(500).json({ message: "Error fetching dashboard data", error });
  }
}
