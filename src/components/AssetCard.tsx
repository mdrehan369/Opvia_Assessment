import { useState } from "react";
import { Asset, Tag } from "../types/asset";
import ColorSwatch from "./ColorSwatch";
import TagBadge from "./TagBadge";

interface Props {
  asset: Asset;
  allTags: Tag[];
  onAssignTag: (asset_id: number, tag_id: number) => void;
  onRemoveTag: (asset_id: number, tag_id: number) => void;
}

export default function AssetCard({
  asset,
  allTags,
  onRemoveTag,
  onAssignTag,
}: Props) {
  const [selectedTag, setSelectedTag] = useState<number>(0);

  const handleAssign = () => {
    if (!selectedTag) return;

    onAssignTag(asset.id, selectedTag);

    setSelectedTag(0);
  };

  return (
    <div
      className="
            rounded-2xl
            border
            border-gray-200
            bg-white
            p-5
            shadow-sm
            transition-all
            duration-200
            hover:-translate-y-1
            hover:shadow-xl
        "
    >
      <div className="flex items-center gap-4">
        <ColorSwatch color={asset.color} />

        <div>
          <h3 className="text-lg font-semibold text-gray-800">{asset.name}</h3>

          <p className="text-sm text-gray-500">Design Asset</p>
        </div>
      </div>

      <div className="mt-6">
        <h4 className="mb-2 text-sm font-semibold text-gray-600">Tags</h4>

        <div className="flex flex-wrap gap-2">
          {asset.tags.length === 0 ? (
            <span className="text-sm text-gray-400">No tags assigned</span>
          ) : (
            asset.tags.map((tag) => (
              <TagBadge
                key={tag.id}
                label={tag.name}
                onRemove={() => onRemoveTag(asset.id, tag.id)}
              />
            ))
          )}
        </div>
      </div>

      <div className="mt-6 flex gap-3">
        <select
          value={selectedTag || 0}
          onChange={(e) => setSelectedTag(Number(e.target.value))}
          className="flex-1 rounded-lg border border-gray-300 px-3 py-2"
        >
          <option value={0}>Select tag</option>

          {allTags
            .filter((tag) => !asset.tags.includes(tag))
            .map((tag) => (
              <option key={tag.id} value={tag.id}>
                {tag.name}
              </option>
            ))}
        </select>
        <button
          onClick={handleAssign}
          className="
                    rounded-lg
                    bg-blue-600
                    px-4
                    py-2
                    font-medium
                    text-white
                    transition
                    hover:bg-blue-700
                "
        >
          Assign
        </button>
      </div>
    </div>
  );
}
