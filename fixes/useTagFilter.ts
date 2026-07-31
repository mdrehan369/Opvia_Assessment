import { useEffect, useState } from "react";

// Added the Item type from my react codebase
type Item = {
  id: number;
  name: string;
  color: string;
  tags: string[];
};

function useTagFilter(items: Item[], tags: string[]) {
  const [selected, setSelected] = useState<string | null>(null);
  const [filtered, setFiltered] = useState<Item[]>(items);
  useEffect(() => {
    if (selected) {
      setFiltered(items.filter((i) => i.tags.includes(selected)));
    } else {
      setFiltered(items);
    }
    // FIX: Removed redundant state update that could trigger unnecessary re-renders.
  }, [
    // FIX: Added selected state for filtering
    items,
    selected,
  ]);
  return { filtered, selected, setSelected };
}
