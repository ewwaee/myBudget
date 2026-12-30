import { useState } from "react";
import { Modal } from "../../../shared/ui/modal";
import type { Expense } from "../../../entities/expense";
import type { EditExpenseModalProps } from "../models/types";

export const EditExpenseModal = ({
  expense,
  onClose,
  onSave,
}: EditExpenseModalProps) => {
  const [amount, setAmount] = useState(String(expense.amount));
  const [description, setDescription] = useState(expense.description);

  const handleSave = () => {
    const newAmount = Number(amount);
    const newDescription = description.trim();

    if (amount.trim() === "" || !Number.isFinite(newAmount) || newAmount < 0) {
      return;
    }

    const updatedExpense: Expense = {
      ...expense,
      amount: newAmount,
      description: newDescription,
    };

    onSave(updatedExpense);
    onClose();
  };

  return (
    <Modal title="Редактировать расход" onClose={onClose}>
      <input
        type="number"
        value={amount}
        onChange={(event) => setAmount(event.target.value)}
      />
      <h2>Изменить описание</h2>
      <input
        type="text"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
      ></input>

      <button onClick={handleSave}>Сохранить</button>
      <button onClick={onClose}>Отмена</button>
    </Modal>
  );
};
