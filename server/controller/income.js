import Income from "../model/income.js";
import mongoose from "mongoose";
// Add Income
export async function AddIncome(req, res) {
  try {
    const { emoji, date, amount, outsource } = req.body;

    if (!emoji || !date || !amount || !outsource) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newIncome = new Income({
      userId: req.user.id, 
      emoji,
      date,
      amount,
      outsource,
    });

    await newIncome.save();

    res.status(201).json({ message: "Income added successfully" });
  } catch (error) {
    console.error("Error adding income:", error);
    res.status(500).json({ message: "Server error" });
  }
}


export async function deleteIncome(req, res) {
  try {
    const incomeId = req.params.id;
    const userId = new mongoose.Types.ObjectId(req.user.id);

   
    if (!mongoose.Types.ObjectId.isValid(incomeId)) {
      return res.status(400).json({ message: "Invalid income ID" });
    }

    
    const deletedIncome = await Income.findOneAndDelete({
      _id: incomeId,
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

export async function getIncome(req, res) {
  try {
    const userId = new mongoose.Types.ObjectId(req.user.id); // Convert string to ObjectId

    const incomes = await Income.aggregate([
      { $match: { userId } },
      {
        $project: {
          _id: 1,
          emoji: 1,
          date: 1,
          amount: 1,
          category: "$outsource",
          type: 1,
          createdAt: 1,
          updatedAt: 1,
          __v: 1,
        },
      },
    ]);

    if (!incomes.length) {
      return res.status(404).json({ message: "Income not found" });
    }

    res.status(200).json(incomes);
  } catch (error) {
    console.error("Error getting income:", error);
    res.status(500).json({ message: "Server error" });
  }
}