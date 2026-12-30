import { useState } from "react";
import {
  calculateTotalExpenses,
  initialCategories,
  type Category,
} from "../../../entities/category";
import { BudgetSummary } from "../../../widgets/budget-summary";
import { CategoryBudgetList } from "../../../widgets/category-budget-list";
import { AddExpenseModal } from "../../../features/add-expense";
import { BudgetSettingsModal } from "../../../features/manage-monthly-budget";
import { EditCategoryLimitModal } from "../../../features/edit-category-limit";
import { CreateCategoryModal } from "../../../features/create-category";
import type { Expense } from "../../../entities/expense";
import { RecentExpenses } from "../../../widgets/recent-expenses";
import { EditExpenseModal } from "../../../features/edit-expense";
import { AddSavingsModal } from "../../../features/add-savings";
import { useLocalStorage } from "../../../shared/hooks/useLocalStorage";

import styles from "./BudgetPage.module.css";
import { EditSavingsModal } from "../../../features/edit-savings";

export const BudgetPage = () => {
  const [income, setIncome] = useLocalStorage("income", 0);
  const [limit, setLimit] = useLocalStorage("limit", 0);
  const [isBudgetSettingsOpen, setIsBudgetSettingsOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(
    null,
  );
  const [isCreateCategoryOpen, setIsCreateCategoryOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [expenses, setExpenses] = useLocalStorage<Expense[]>("expenses", []);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [categories, setCategories] = useLocalStorage<Category[]>(
    "categories",
    initialCategories,
  );
  const [savings, setSavings] = useLocalStorage("savings", 0);
  const [isAddSavingsOpen, setIsAddSavingsOpen] = useState(false);
  const [isUpdateSavingsOpen, setIsUpdateSavingsOpen] = useState(false);

  const handleCreateCategory = (newCategory: Category) => {
    setCategories((prevCategories) => [...prevCategories, newCategory]);
  };

  const handleAddSavings = (amount: number) => {
    setSavings((prevSavings) => prevSavings + amount);
  };

  const handleUpdateSavings = (newAmount: number) => {
    setSavings(newAmount);
  };

  const expensesTotal = calculateTotalExpenses(expenses);

  const categoriesWithSpent = categories.map((category) => {
    const categoryExpenses = expenses.filter(
      (expense) => expense.categoryId === category.id,
    );

    const spent = categoryExpenses.reduce(
      (sum, expense) => sum + expense.amount,
      0,
    );

    return {
      ...category,
      spent: spent,
    };
  });

  const handleUpdateCategoryLimit = (categoryId: string, newLimit: number) => {
    setCategories((prevCategories) =>
      prevCategories.map((category) =>
        category.id === categoryId
          ? { ...category, limit: newLimit }
          : category,
      ),
    );
  };

  const handleCreateExpense = (newExpense: Expense) => {
    setExpenses((prevExpenses) => [...prevExpenses, newExpense]);
  };

  const handleDeleteExpense = (expenseId: string) => {
    setExpenses((prevExpenses) =>
      prevExpenses.filter((expense) => expense.id !== expenseId),
    );
  };

  const handleUpdateExpense = (updatedExpense: Expense) => {
    setExpenses((prevExpenses) =>
      prevExpenses.map((expense) =>
        expense.id === updatedExpense.id ? updatedExpense : expense,
      ),
    );
  };

  return (
    <main className={styles.page}>
      <h1 className={styles.title}>Мой бюджет</h1>

      <BudgetSummary
        spent={expensesTotal}
        limit={limit}
        income={income}
        savings={savings}
        onAddSavings={() => setIsAddSavingsOpen(true)}
        onEditSavings={() => setIsUpdateSavingsOpen(true)}
      />

      <div className={styles.actions}>
        <button
          className={styles.actionButton}
          onClick={() => setIsBudgetSettingsOpen(true)}
        >
          Доход и лимит
        </button>

        <button
          className={styles.actionButton}
          onClick={() => setIsCreateCategoryOpen(true)}
        >
          + Добавить категорию
        </button>
      </div>

      <CategoryBudgetList
        categories={categoriesWithSpent}
        onCategoryClick={setSelectedCategory}
        onEditCategory={setEditingCategory}
      />

      {isAddSavingsOpen && (
        <AddSavingsModal
          onClose={() => setIsAddSavingsOpen(false)}
          onSave={handleAddSavings}
        />
      )}

      {isUpdateSavingsOpen && (
        <EditSavingsModal
          onClose={() => setIsUpdateSavingsOpen(false)}
          onSave={handleUpdateSavings}
          amount={savings}
        ></EditSavingsModal>
      )}

      {selectedCategory && (
        <AddExpenseModal
          category={selectedCategory}
          onClose={() => setSelectedCategory(null)}
          onAddExpense={handleCreateExpense}
        />
      )}

      {isBudgetSettingsOpen && (
        <BudgetSettingsModal
          income={income}
          limit={limit}
          onClose={() => setIsBudgetSettingsOpen(false)}
          onSave={(newIncome, newLimit) => {
            setIncome(newIncome);
            setLimit(newLimit);
            setIsBudgetSettingsOpen(false);
          }}
        />
      )}

      {isCreateCategoryOpen && (
        <CreateCategoryModal
          onClose={() => setIsCreateCategoryOpen(false)}
          onSave={handleCreateCategory}
        />
      )}

      {editingCategory && (
        <EditCategoryLimitModal
          category={editingCategory}
          onClose={() => setEditingCategory(null)}
          onSave={handleUpdateCategoryLimit}
        />
      )}

      <RecentExpenses
        expenses={expenses}
        categories={categories}
        onDelete={handleDeleteExpense}
        onEdit={setEditingExpense}
      />

      {editingExpense && (
        <EditExpenseModal
          expense={editingExpense}
          onClose={() => setEditingExpense(null)}
          onSave={handleUpdateExpense}
        ></EditExpenseModal>
      )}
    </main>
  );
};
