interface Props {
  color: string;
}

export default function ColorSwatch({ color }: Props) {
  return (
    <div
      className="h-12 w-12 rounded-xl border border-gray-200 shadow-sm"
      style={{ backgroundColor: color }}
    />
  );
}
