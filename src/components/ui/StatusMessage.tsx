/** Ruled message for empty and failed content, with an optional way forward. */
export function StatusMessage({
  message,
  actionLabel,
  onAction,
}: {
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="border-y border-line py-10">
      <p className="type-item">{message}</p>
      {onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-2 min-h-11 text-sm font-semibold text-teal underline decoration-teal/35 underline-offset-[6px] transition-colors hover:decoration-current"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
