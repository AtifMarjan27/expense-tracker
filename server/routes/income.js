import express from 'express'
import { AddIncome, deleteIncome, getIncome } from '../controller/income.js'
import { authenticate } from '../middleware/authmiddlware.js';
const IncomeRouter = express.Router()


IncomeRouter.post('/add',authenticate,AddIncome);
IncomeRouter.get('/get',authenticate,getIncome)
IncomeRouter.delete("/delete/:id", authenticate, deleteIncome);


export {IncomeRouter}