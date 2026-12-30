import { useState } from "react";
import { Modal } from "../../../shared/ui/modal";
import type { AddSavingsModalProps } from "../models/types";

export const AddSavingsModal = ({ onClose, onSave }: AddSavingsModalProps) => {
  const [amount, setAmount] = useState("");

  const handleSave = () => {
    const newAmount = Number(amount);

    if (newAmount <= 0) return;

    onSave(newAmount);
    onClose();
  };

  return (
    <Modal title="Пополнить накопления" onClose={onClose}>
      <input
        type="number"
        placeholder="Сумма пополнения"
        value={amount}
        onChange={(event) => setAmount(event.target.value)}
      />

      <button onClick={handleSave}>Добавить</button>
      <button onClick={onClose}>Отмена</button>
    </Modal>
  );
};
