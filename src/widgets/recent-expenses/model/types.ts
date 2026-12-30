import type { Category } from "../../../entities/category";
import type { Expense } from "../../../entities/expense";

export interface RecentExpensesProps {
  expenses: Expense[];
  categories: Category[];
  onDelete: (expenseId: string) => void;
  onEdit: (expense: Expense) => void;
}
