import { ViewTransition } from "react";
import Link from "next/link";
import TagBadge from "./TagBadge";
import { getTagSlug } from "@/lib/tags";
import type { PostFrontmatter } from "@/lib/types";

export default function PostCard({
  slug,
  frontmatter,
}: {
  slug: string;
  frontmatter: PostFrontmatter;
}) {
  return (
    <ViewTransition name={`post-${slug}`}>
      <article className="post-card">
        <Link href={`/blog/${slug}`} className="post-card-link">
          <time className="post-card-date">{frontmatter.date}</time>
          <h2 className="post-card-title">{frontmatter.title}</h2>
          <p className="post-card-desc">{frontmatter.description}</p>
        </Link>
        <div className="post-card-tags">
          {frontmatter.tags.map((tag) => (
            <TagBadge key={tag} tag={tag} slug={getTagSlug(tag)} />
          ))}
        </div>
      </article>
    </ViewTransition>
  );
}
