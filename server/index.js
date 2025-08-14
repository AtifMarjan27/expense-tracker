import dotenv from "dotenv";
dotenv.config();

import express from "express";
import { databaseConncetion } from "./db.js";
import UserRouter from "./routes/user.js";
import { IncomeRouter } from "./routes/income.js";
import { ExpenseRouter } from "./routes/expenses.js";
import cors from "cors";
import path from "path";

const PORT = process.env.PORT || 5000;
const server = express();

server.use(cors());
server.use(express.json());

// ✅ Serve files from uploads folder at /upload/
server.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

// Routes
server.use("/user", UserRouter);
server.use("/income", IncomeRouter);
server.use("/expense", ExpenseRouter);

// Connect DB
databaseConncetion();

server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
