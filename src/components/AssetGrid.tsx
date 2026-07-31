import { Asset, Tag } from "../types/asset";
import AssetCard from "./AssetCard";

interface Props {
  assets: Asset[];
  allTags: Tag[];
  onAssignTag: (asset_id: number, tag_id: number) => void;
  onRemoveTag: (asset_id: number, tag_id: number) => void;
}

export default function AssetGrid({
  assets,
  onAssignTag,
  onRemoveTag,
  allTags,
}: Props) {
  return assets.length == 0 ? (
    <div className="w-full text-center">
      No items matching the current filter
    </div>
  ) : (
    <div
      className="
            grid
            gap-6
            md:grid-cols-2
            xl:grid-cols-3
        "
    >
      {assets.map((asset) => (
        <AssetCard
          key={asset.id}
          asset={asset}
          onAssignTag={onAssignTag}
          allTags={allTags}
          onRemoveTag={onRemoveTag}
        />
      ))}
    </div>
  );
}
