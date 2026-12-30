import { useState } from "react";
import { Modal } from "../../../shared/ui/modal";
import type { EditSavingsModalProps } from "../models/types";

export const EditSavingsModal = ({
  onClose,
  onSave,
  amount: savings,
}: EditSavingsModalProps) => {
  const [inputAmount, setAmount] = useState(savings);

  const handleSave = () => {
    if (!Number.isFinite(inputAmount) || inputAmount < 0) {
      return;
    }

    onSave(inputAmount);
    onClose();
  };

  return (
    <Modal title="Редактировать накопления" onClose={onClose}>
      <input
        type="number"
        value={inputAmount}
        onChange={(event) => setAmount(event.target.valueAsNumber)}
      />

      <button onClick={handleSave}>Сохранить</button>
      <button onClick={onClose}>Отмена</button>
    </Modal>
  );
};
