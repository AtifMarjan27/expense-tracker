import express from 'express'
import { authenticate } from '../middleware/authmiddlware.js';
import { AddExpense, Dashboard, DashboardData, getExpense } from '../controller/expenses.js';
import { deleteExpense } from '../controller/expenses.js';
const ExpenseRouter = express.Router()


ExpenseRouter.post('/add',authenticate ,AddExpense);
ExpenseRouter.get('/get',authenticate,getExpense)
ExpenseRouter.get('/ex',authenticate,Dashboard)
ExpenseRouter.get('/all',authenticate,DashboardData)
ExpenseRouter.delete('/delete/:id',authenticate,deleteExpense)

export {ExpenseRouter}