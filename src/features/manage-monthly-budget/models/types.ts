export interface BudgetSettingsModalProps {
  income: number;
  limit: number;
  onClose: () => void;
  onSave: (income: number, limit: number) => void;
}
