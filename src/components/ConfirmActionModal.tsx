interface ConfirmActionModalProps {
  open: boolean;
  title: string;
  description: string;
  details?: string[];
  confirmLabel?: string;
  cancelLabel?: string;
  loadingLabel?: string;
  isLoading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmActionModal({
  open,
  title,
  description,
  details,
  confirmLabel = 'Conferma',
  cancelLabel = 'Annulla',
  loadingLabel = 'Invio in corso...',
  isLoading = false,
  onConfirm,
  onCancel,
}: ConfirmActionModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-gutter-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
    >
      <div className="w-full max-w-sm rounded-xl bg-light-surface-container-lowest border border-champagne-gold shadow-lg p-gutter-lg flex flex-col gap-gutter-md">
        <div className="flex items-start gap-gutter-sm">
          <span
            className="material-symbols-outlined text-headline-md text-light-primary shrink-0"
            aria-hidden="true"
          >
            verified_user
          </span>
          <div className="flex flex-col gap-gutter-xs">
            <h2
              id="confirm-modal-title"
              className="font-headline text-title-lg text-light-on-surface"
            >
              {title}
            </h2>
            <p className="text-body-md text-light-on-surface-variant text-pretty">
              {description}
            </p>
          </div>
        </div>

        {details && details.length > 0 && (
          <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-sm flex flex-col gap-1">
            {details.map((item, idx) => (
              <p
                key={idx}
                className="text-body-md text-light-on-surface break-words"
              >
                {item}
              </p>
            ))}
          </div>
        )}

        <div className="flex items-center justify-end gap-gutter-sm pt-gutter-xs">
          <button
            type="button"
            disabled={isLoading}
            onClick={onCancel}
            className="px-gutter-md py-2.5 rounded-full bg-light-surface-container-high text-light-on-surface border border-light-outline-variant text-label-lg font-label hover:bg-light-surface-container-highest transition-colors cursor-pointer disabled:opacity-50"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            disabled={isLoading}
            onClick={onConfirm}
            className="px-gutter-md py-2.5 rounded-full bg-light-primary text-light-on-primary text-label-lg font-label hover:bg-light-primary-container transition-colors cursor-pointer disabled:opacity-50"
          >
            {isLoading ? loadingLabel : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
