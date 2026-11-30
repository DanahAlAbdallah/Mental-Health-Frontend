type ConfirmModalProps = {
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
  onCancel: () => void;
  isLoading?: boolean;
  variant?: "danger" | "primary";
};

function ConfirmModal({
  title,
  message,
  confirmText = "Confirm",
  cancelText = "Cancel",
  onConfirm,
  onCancel,
  isLoading = false,
  variant = "primary",
}: ConfirmModalProps) {
  const confirmButtonStyle =
    variant === "danger"
      ? "bg-red-600 hover:bg-red-700"
      : "bg-primary hover:bg-primary-hover";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 backdrop-blur-sm"
      onClick={() => !isLoading && onCancel()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-modal-title"
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className={`mb-4 flex h-12 w-12 items-center justify-center rounded-full ${
            variant === "danger" ? "bg-red-50" : "bg-primary/10"
          }`}
        >
          <span
            className={`text-xl font-bold ${
              variant === "danger" ? "text-red-600" : "text-primary"
            }`}
          >
            !
          </span>
        </div>

        <h2 id="confirm-modal-title" className="text-xl font-bold text-heading">
          {title}
        </h2>

        <p className="mt-2 text-sm leading-6 text-muted">{message}</p>

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            disabled={isLoading}
            onClick={onCancel}
            className="rounded-xl border border-border px-5 py-2.5 text-sm font-medium text-heading transition hover:bg-background-soft disabled:opacity-60"
          >
            {cancelText}
          </button>

          <button
            type="button"
            disabled={isLoading}
            onClick={onConfirm}
            className={`rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition disabled:opacity-60 ${confirmButtonStyle}`}
          >
            {isLoading ? "Please wait..." : confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmModal;
