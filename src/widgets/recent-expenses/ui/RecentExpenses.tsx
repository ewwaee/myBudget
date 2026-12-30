import { useState } from "react";
import styles from "./RecentExpenses.module.css";
import type { RecentExpensesProps } from "../model/types";
import { ALL_CATEGORIES } from "../consts/constants";

export const RecentExpenses = ({
  expenses,
  categories,
  onDelete,
  onEdit,
}: RecentExpensesProps) => {
  const [selectedCategoryId, setSelectedCategoryId] = useState(ALL_CATEGORIES);

  const filteredExpenses = expenses.filter((expense) => {
    return (
      selectedCategoryId === ALL_CATEGORIES ||
      expense.categoryId === selectedCategoryId
    );
  });

  return (
    <section className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.title}>История расходов</h2>

        <div className={styles.filterWrapper}>
          <span className={styles.filterIcon} aria-hidden="true">
            ☷
          </span>

          <select
            className={styles.categoryFilter}
            value={selectedCategoryId}
            onChange={(event) => setSelectedCategoryId(event.target.value)}
            aria-label="Фильтр по категории"
          >
            <option value={ALL_CATEGORIES}>Все категории</option>

            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.icon} {category.name}
              </option>
            ))}
          </select>

          <span className={styles.filterArrow} aria-hidden="true">
            ⌄
          </span>
        </div>
      </div>

      {filteredExpenses.length === 0 && (
        <p className={styles.empty}>
          {expenses.length === 0
            ? "Пока нет расходов. Добавь первую покупку!"
            : "В выбранной категории пока нет расходов"}
        </p>
      )}

      {filteredExpenses.map((expense) => {
        const category = categories.find(
          (category) => category.id === expense.categoryId,
        );

        return (
          <div key={expense.id} className={styles.expenseItem}>
            <span className={styles.icon}>{category?.icon ?? "💸"}</span>

            <div className={styles.info}>
              <span className={styles.description}>
                {expense.description || "Без описания"}
              </span>

              <span className={styles.category}>
                {category?.name ?? "Без категории"}
              </span>
            </div>

            <span className={styles.amount}>−{expense.amount} ₸</span>

            <button
              type="button"
              className={styles.deleteButton}
              onClick={() => onDelete(expense.id)}
              title="Удалить расход"
              aria-label={`Удалить расход ${expense.description || "без описания"}`}
            >
              🗑️
            </button>

            <button
              type="button"
              className={styles.editButton}
              onClick={() => onEdit(expense)}
              title="Редактировать расход"
              aria-label={`Редактировать расход ${expense.description || "без описания"}`}
            >
              ✏️
            </button>
          </div>
        );
      })}
    </section>
  );
};
