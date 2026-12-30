import { CategoryCard } from "../../../entities/category";
import type { CategoryBudgetListProps } from "../model/types";
import styles from "./CategoryBudgetList.module.css";

export const CategoryBudgetList = ({
  categories,
  onCategoryClick,
  onEditCategory,
}: CategoryBudgetListProps) => {
  return (
    <section className={styles.list}>
      <h2 className={styles.title}>Категории</h2>

      {categories.map((category) => (
        <div key={category.id} className={styles.categoryItem}>
          <CategoryCard category={category} />

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.addButton}
              onClick={() => onCategoryClick(category)}
            >
              + Добавить расход
            </button>

            <button
              type="button"
              className={styles.editButton}
              onClick={() => onEditCategory(category)}
            >
              Изменить лимит
            </button>
          </div>
        </div>
      ))}
    </section>
  );
};
