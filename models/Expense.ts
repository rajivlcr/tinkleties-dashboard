import mongoose, { Schema } from "mongoose";

const ExpenseSchema = new Schema(
  {
    title: String,

    amount: Number,
    date: Date,
    category: String,
  },
  {
    timestamps: true,
  },
);

export default mongoose.models.Expense ||
  mongoose.model("Expense", ExpenseSchema);
