import { SpontaneousApplicationForm } from './SpontaneousApplicationForm';

interface SpontaneousApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function SpontaneousApplicationModal({
  isOpen,
  onClose,
  onSuccess,
}: SpontaneousApplicationModalProps) {
  if (!isOpen) return null;

  const handleSuccess = () => {
    onSuccess();
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Apply spontaneously</h2>
          <button className="modal-close" onClick={onClose}>
            ×
          </button>
        </div>
        <SpontaneousApplicationForm onSuccess={handleSuccess} />
      </div>
    </div>
  );
}

