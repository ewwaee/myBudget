import type { Expense } from "../../../entities/expense";

export interface EditExpenseModalProps {
  expense: Expense;
  onClose: () => void;
  onSave: (updatedExpense: Expense) => void;
}
