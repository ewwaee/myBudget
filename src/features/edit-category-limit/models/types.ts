import type { Category } from "../../../entities/category";

export interface EditCategoryLimitModalProps {
  category: Category;
  onClose: () => void;
  onSave: (categoryId: string, limit: number) => void;
}
