interface Props {
  label: string;
  onRemove?: () => void;
}

export default function TagBadge({ label, onRemove }: Props) {
  return (
    <div className="flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
      <span>{label}</span>

      {onRemove && (
        <button
          onClick={onRemove}
          className="text-blue-500 transition hover:text-red-500"
        >
          ✕
        </button>
      )}
    </div>
  );
}
