export interface EditSavingsModalProps {
  onClose: () => void;
  onSave: (updatedSavings: number) => void;
  amount: number;
}
