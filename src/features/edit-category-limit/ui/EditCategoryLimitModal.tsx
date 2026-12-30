import { useState } from "react";
import { Modal } from "../../../shared/ui/modal";
import type { EditCategoryLimitModalProps } from "../models/types";

export const EditCategoryLimitModal = ({
  category,
  onClose,
  onSave,
}: EditCategoryLimitModalProps) => {
  const [limit, setLimit] = useState(String(category.limit));

  const handleSave = () => {
    const newLimit = Number(limit);

    if (limit.trim() === "" || !Number.isFinite(newLimit) || newLimit < 0) {
      return;
    }

    onSave(category.id, newLimit);
    onClose();
  };

  return (
    <Modal title="Изменить лимит" onClose={onClose}>
      <h2>Изменить лимит</h2>

      <p>Категория: {category.name}</p>

      <input
        type="number"
        value={limit}
        onChange={(event) => setLimit(event.target.value)}
      />

      <button onClick={handleSave}>Сохранить</button>
      <button onClick={onClose}>Отмена</button>
    </Modal>
  );
};
