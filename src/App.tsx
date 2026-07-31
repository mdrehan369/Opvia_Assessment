import Layout from "./components/Layout";
import AssetGrid from "./components/AssetGrid";
import { useEffect, useState } from "react";
import TagCreator from "./components/TagCreator";
import TagFilter from "./components/TagFilter";
import useTagFilter from "./hooks/useTagFilter";
import { invoke } from "@tauri-apps/api/core";
import { Asset, Tag } from "./types/asset";

async function getAssets() {
  try {
    const res = await invoke<Asset[]>("get_assets");
    console.log(res);
    return res;
  } catch (err) {
    console.error(err);
    return [];
  }
}

async function getTags() {
  try {
    const res = await invoke<[]>("get_tags");
    console.log(res);
    return res;
  } catch (err) {
    console.error(err);
    return [];
  }
}

async function createTag(name: string) {
  try {
    const res = await invoke<Tag>("create_tag", { name });
    return res;
  } catch (err) {
    console.error(err);
  }
}

function App() {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [tags, setTags] = useState<Tag[]>([]);

  async function addTag(tag: string) {
    if (tags.find((t) => t.name == tag)) return;
    const res = await createTag(tag);
    if (!res) return;
    setTags([...tags, res]);
  }

  async function assignTag(asset_id: number, tag_id: number) {
    console.log(asset_id, tag_id);
    await invoke("assign_tag", { asset_id, tag_id });
    const tag = tags.find((t) => t.id == tag_id);
    if (!tag) return;
    setAssets((prev) =>
      prev.map((asset) =>
        asset.id === asset_id
          ? {
              ...asset,
              tags: [...asset.tags, tag],
            }
          : asset,
      ),
    );
  }

  async function removeTag(asset_id: number, tag_id: number) {
    await invoke("remove_tag", { asset_id, tag_id });
    setAssets((prev) =>
      prev.map((asset) =>
        asset.id === asset_id
          ? {
              ...asset,
              tags: asset.tags.filter((t) => t.id !== tag_id),
            }
          : asset,
      ),
    );
  }

  const { filtered, selected, setSelected } = useTagFilter(assets);
  useEffect(() => {
    (async () => {
      const assets = await getAssets();
      const tags = await getTags();

      setAssets(assets);
      setTags(tags);
    })();
  }, []);
  return (
    <Layout>
      <TagCreator onAddTag={addTag} />

      <TagFilter tags={tags} selectedTag={selected} onSelect={setSelected} />

      <AssetGrid
        assets={filtered}
        allTags={tags}
        onAssignTag={assignTag}
        onRemoveTag={removeTag}
      />
    </Layout>
  );
}

export default App;
