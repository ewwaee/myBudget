import type { BudgetSummaryProps } from "../models/types";
import styles from "./BudgetSummary.module.css";

export const BudgetSummary = ({
  spent,
  limit,
  income,
  savings,
  onAddSavings,
  onEditSavings,
}: BudgetSummaryProps) => {
  const remaining = limit - spent;
  const progress = limit > 0 ? (spent / limit) * 100 : 0;

  return (
    <>
      <section className={styles.card}>
        <p className={styles.label}>ДОСТУПНО ДЛЯ ТРАТ</p>

        <h2 className={styles.remaining}>{remaining} ₸</h2>

        <div className={styles.details}>
          <div>
            <p className={styles.detailLabel}>Лимит</p>
            <p className={styles.detailValue}>{limit} ₸</p>
          </div>

          <div className={styles.spentBlock}>
            <p className={styles.detailLabel}>Потрачено</p>
            <p className={styles.detailValue}>{spent} ₸</p>
          </div>
        </div>

        <div className={styles.progress}>
          <div
            className={styles.progressFill}
            style={{ width: `${Math.min(Math.max(progress, 0), 100)}%` }}
          />
        </div>
      </section>
      <div className={styles.summaryCards}>
        <div className={styles.smallCard}>
          <p className={styles.smallCardLabel}>💰 Доход</p>

          <h3 className={styles.smallCardAmount}>{income} ₸</h3>
        </div>

        <div className={styles.smallCard}>
          <div className={styles.savingsHeader}>
            <p className={styles.smallCardLabel}>🐷 Накопления</p>
            <div className={styles.savingsActions}>
              <button
                type="button"
                className={styles.addSavingsButton}
                onClick={onAddSavings}
                aria-label="Пополнить накопления"
              >
                +
              </button>

              <button
                type="button"
                className={styles.editSavingsButton}
                onClick={onEditSavings}
                aria-label="Редактировать накопления"
              >
                ✏️
              </button>
            </div>
          </div>

          <h3 className={styles.smallCardAmount}>{savings} ₸</h3>
        </div>
      </div>
    </>
  );
};
