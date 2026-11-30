import { AlertTriangle } from 'lucide-react';

export default function ConfirmDialog({
  open,
  title = 'Confirm Action',
  message = 'Are you sure you want to proceed?',
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  danger = true,
  onConfirm,
  onCancel,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-emerald-deep/60 backdrop-blur-sm p-4">
      <div className="bg-white border border-sand rounded-2xl max-w-md w-full p-6 shadow-2xl animate-fade-up">
        <div className="flex items-start gap-4">
          <div
            className={`p-3 rounded-full shrink-0 ${
              danger ? 'bg-red-50 text-red-600' : 'bg-gold/15 text-gold-dark'
            }`}
          >
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-serif text-2xl font-semibold text-emerald-deep">{title}</h3>
            <p className="mt-2 text-sm text-emerald-deep/75 leading-relaxed">{message}</p>
          </div>
        </div>
        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-lg border border-sand text-sm font-medium text-emerald-deep hover:bg-cream transition"
          >
            {cancelText}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`px-4 py-2 rounded-lg text-sm font-semibold text-white transition ${
              danger ? 'bg-red-600 hover:bg-red-700' : 'bg-emerald-royal hover:bg-emerald-luxury'
            }`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
