import { getAllTags, getPostsByTag } from "@/lib/posts";
import { getTagName } from "@/lib/tags";
import PostCard from "@/components/PostCard";
import type { Metadata } from "next";

export const dynamicParams = false;

export async function generateStaticParams() {
  const tags = await getAllTags();
  return tags.map((t) => ({ tag: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tag: string }>;
}): Promise<Metadata> {
  const { tag } = await params;
  const tagName = getTagName(tag) ?? tag;
  return {
    title: `#${tagName} の記事`,
    description: `「${tagName}」タグが付いた記事の一覧`,
  };
}

export default async function TagPage({
  params,
}: {
  params: Promise<{ tag: string }>;
}) {
  const { tag } = await params;
  const tagName = getTagName(tag) ?? tag;
  const posts = await getPostsByTag(tagName);

  return (
    <div>
      <h1 className="page-title">
        <span className="tag-prefix">#</span>
        {tagName}
      </h1>
      <div className="post-grid">
        {posts.map((post) => (
          <PostCard
            key={post.slug}
            slug={post.slug}
            frontmatter={post.frontmatter}
          />
        ))}
      </div>
    </div>
  );
}
