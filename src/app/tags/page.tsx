import { getAllTags } from "@/lib/posts";
import TagBadge from "@/components/TagBadge";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "タグ一覧",
  description: "すべてのタグを一覧表示します",
};

export default async function TagsPage() {
  const tags = await getAllTags();

  return (
    <div>
      <h1 className="page-title">タグ一覧</h1>
      <div className="tag-grid">
        {tags.map((tag) => (
          <TagBadge key={tag.name} tag={tag.name} slug={tag.slug} count={tag.count} />
        ))}
      </div>
    </div>
  );
}
