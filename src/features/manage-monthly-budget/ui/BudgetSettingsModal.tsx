import { useState } from "react";
import { Modal } from "../../../shared/ui/modal";
import type { BudgetSettingsModalProps } from "../models/types";

export const BudgetSettingsModal = ({
  income,
  limit,
  onClose,
  onSave,
}: BudgetSettingsModalProps) => {
  const [newIncome, setNewIncome] = useState(income);
  const [newLimit, setNewLimit] = useState(limit);

  const handleSave = () => {
    if (
      !Number.isFinite(newIncome) ||
      !Number.isFinite(newLimit) ||
      newIncome < 0 ||
      newLimit < 0
    ) {
      return;
    }

    onSave(newIncome, newLimit);
  };

  return (
    <Modal title="Настройка бюджета" onClose={onClose}>
      <label htmlFor="budget-income">Доход за месяц</label>
      <input
        id="budget-income"
        type="number"
        min="0"
        value={newIncome}
        onChange={(event) => setNewIncome(event.target.valueAsNumber)}
      />

      <label htmlFor="budget-limit">Общий лимит расходов</label>
      <input
        id="budget-limit"
        type="number"
        min="0"
        value={newLimit}
        onChange={(event) => setNewLimit(event.target.valueAsNumber)}
      />

      <button type="button" onClick={handleSave}>
        Сохранить
      </button>
    </Modal>
  );
};
