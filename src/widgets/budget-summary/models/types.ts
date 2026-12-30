export interface BudgetSummaryProps {
  spent: number;
  limit: number;
  income: number;
  savings: number;
  onAddSavings: () => void;
  onEditSavings: () => void;
}
