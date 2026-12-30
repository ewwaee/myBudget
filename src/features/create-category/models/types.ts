import type { Category } from "../../../entities/category";

export interface CreateCategoryModalProps {
  onClose: () => void;
  onSave: (category: Category) => void;
}
