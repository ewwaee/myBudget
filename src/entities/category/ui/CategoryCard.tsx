import type { CategoryCardProps } from "../model/types";
import styles from "./CategoryCard.module.css";

export const CategoryCard = ({ category }: CategoryCardProps) => {
  const remaining = category.limit - category.spent;

  const progress =
    category.limit > 0
      ? (category.spent / category.limit) * 100
      : category.spent > 0
        ? 100
        : 0;

  const isOverBudget = category.spent > category.limit;

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3 className={styles.name}>
          {category.icon} {category.name}
        </h3>

        <span className={styles.amount}>
          {category.spent} / {category.limit} ₸
        </span>
      </div>

      <div className={styles.progress}>
        <div
          className={`${styles.progressFill} ${
            isOverBudget ? styles.progressOver : ""
          }`}
          style={{ width: `${Math.min(progress, 100)}%` }}
        />
      </div>

      <div className={styles.footer}>
        <span>{Math.round(progress)}%</span>

        <span className={isOverBudget ? styles.overBudget : ""}>
          {isOverBudget
            ? `Перерасход ${Math.abs(remaining)} ₸`
            : `Осталось ${remaining} ₸`}
        </span>
      </div>
    </div>
  );
};
