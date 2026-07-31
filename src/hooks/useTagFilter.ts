import { useEffect, useState } from "react";
import { Asset } from "../types/asset";

export default function useTagFilter(items: Asset[]) {
  const [selected, setSelected] = useState<number | null>(null);
  const [filtered, setFiltered] = useState<Asset[]>(items);
  useEffect(() => {
    if (selected) {
      setFiltered(items.filter((i) => i.tags.find((t) => t.id == selected)));
    } else {
      setFiltered(items);
    }
  }, [items, selected]);
  return { filtered, selected, setSelected };
}
