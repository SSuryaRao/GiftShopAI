const STARTERS = [
  'Gift for Dad under $50',
  'Tech gifts for teenagers',
  'Romantic anniversary gift',
  'Gift for a book lover',
  'Last-minute gift ideas',
  'Birthday gift for a 10-year-old',
];

interface Props {
  onSelect: (prompt: string) => void;
}

export function StarterPrompts({ onSelect }: Props) {
  return (
    <div className="flex flex-wrap gap-2 justify-center">
      {STARTERS.map((s) => (
        <button
          key={s}
          onClick={() => onSelect(s)}
          className="rounded-full border border-violet-200 bg-violet-50 px-4 py-2 text-sm text-violet-700 hover:bg-violet-100 transition-colors"
        >
          {s}
        </button>
      ))}
    </div>
  );
}
