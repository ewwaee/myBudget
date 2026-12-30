import { useState } from "react";
import type { Category } from "../../../entities/category";
import { Modal } from "../../../shared/ui/modal";

import styles from "./CreateCategoryModal.module.css";
import type { CreateCategoryModalProps } from "../models/types";
import { CATEGORY_ICONS } from "../consts/const";

export const CreateCategoryModal = ({
  onClose,
  onSave,
}: CreateCategoryModalProps) => {
  const [name, setName] = useState("");
  const [icon, setIcon] = useState("");
  const [limit, setLimit] = useState("");

  const handleSave = () => {
    const newLimit = Number(limit);

    if (
      !name.trim() ||
      limit.trim() === "" ||
      !Number.isFinite(newLimit) ||
      newLimit < 0
    ) {
      return;
    }

    const newCategory: Category = {
      id: crypto.randomUUID(),
      name: name.trim(),
      icon: icon.trim() || "📁",
      limit: newLimit,
      spent: 0,
    };

    onSave(newCategory);
    onClose();
  };

  return (
    <Modal title="Добавить категорию" onClose={onClose}>
      <input
        type="text"
        placeholder="Название категории"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />

      <div className={styles.iconGrid}>
        {CATEGORY_ICONS.map((emoji) => (
          <button
            key={emoji}
            type="button"
            className={`${styles.iconButton} ${
              icon === emoji ? styles.selectedIcon : ""
            }`}
            onClick={() => setIcon(emoji)}
          >
            {emoji}
          </button>
        ))}
      </div>

      <input
        type="number"
        placeholder="Лимит"
        value={limit}
        onChange={(event) => setLimit(event.target.value)}
      />

      <button onClick={handleSave}>Создать</button>

      <button onClick={onClose}>Отмена</button>
    </Modal>
  );
};
