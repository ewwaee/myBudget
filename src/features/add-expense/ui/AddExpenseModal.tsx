import { useState } from "react";
import { Modal } from "../../../shared/ui/modal";
import type { Expense } from "../../../entities/expense";
import type { AddExpenseModalProps } from "../model/types";

export const AddExpenseModal = ({
  category,
  onClose,
  onAddExpense,
}: AddExpenseModalProps) => {
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = () => {
    const expenseAmount = Number(amount);

    if (!Number.isFinite(expenseAmount) || expenseAmount <= 0) {
      return;
    }

    const newExpense: Expense = {
      id: crypto.randomUUID(),
      categoryId: category.id,
      description: description.trim(),
      amount: expenseAmount,
      date: new Date().toISOString(),
    };

    onAddExpense(newExpense);
    onClose();
  };

  return (
    <Modal title="Добавить расход" onClose={onClose}>
      <p>Категория: {category.name}</p>

      <input
        type="number"
        placeholder="Сумма"
        value={amount}
        onChange={(event) => setAmount(event.target.value)}
      ></input>

      <input
        type="text"
        placeholder="Описание"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
      ></input>

      <button onClick={handleSubmit}>Добавить Расход</button>

      <button onClick={onClose}>Закрыть</button>
    </Modal>
  );
};
