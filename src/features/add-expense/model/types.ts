import type { Category } from "../../../entities/category";
import type { Expense } from "../../../entities/expense";

export interface AddExpenseModalProps {
  category: Category;
  onClose: () => void;
  onAddExpense: (expense: Expense) => void;
}
