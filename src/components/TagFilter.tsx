import { Tag } from "../types/asset";

interface Props {
  tags: Tag[];
  selectedTag: number | null;
  onSelect: (tag: number | null) => void;
}

export default function TagFilter({ tags, selectedTag, onSelect }: Props) {
  return (
    <div className="mb-8">
      <h2 className="mb-3 text-lg font-semibold">Filter</h2>

      {tags.length == 0 ? (
        <div>No tags created yet!</div>
      ) : (
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => onSelect(null)}
            className={`rounded-full px-4 py-2 ${
              selectedTag === null ? "bg-blue-600 text-white" : "bg-gray-100"
            }`}
          >
            All
          </button>
          {tags.map((tag) => (
            <button
              key={tag.id}
              onClick={() => onSelect(tag.id)}
              className={`rounded-full px-4 py-2 ${
                selectedTag === tag.id
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100"
              }`}
            >
              {tag.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
