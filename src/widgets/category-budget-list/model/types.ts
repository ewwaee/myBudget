import type { Category } from "../../../entities/category";

export interface CategoryBudgetListProps {
  categories: Category[];
  onCategoryClick: (category: Category) => void;
  onEditCategory: (category: Category) => void;
}
