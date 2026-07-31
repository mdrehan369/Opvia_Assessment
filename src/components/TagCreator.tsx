import { useState } from "react";

interface Props {
  onAddTag: (tag: string) => void;
}

export default function TagCreator({ onAddTag }: Props) {
  const [value, setValue] = useState("");

  function handleSubmit() {
    const tag = value.trim();

    if (!tag) return;

    onAddTag(tag);

    setValue("");
  }

  return (
    <div className="mb-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold">Create Tag</h2>

      <div className="mt-4 flex gap-3">
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Tag name..."
          className="flex-1 rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
        />

        <button
          onClick={handleSubmit}
          className="rounded-lg bg-blue-600 px-6 text-white hover:bg-blue-700"
        >
          Add
        </button>
      </div>
    </div>
  );
}
