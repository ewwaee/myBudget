export interface Category {
  id: string;
  name: string;
  icon: string;
  limit: number;
  spent: number;
}

export interface CategoryCardProps {
  category: Category;
}
