import { ViewTransition } from "react";
import { notFound } from "next/navigation";
import { getPostBySlug, getPostSlugs } from "@/lib/posts";
import { getTagSlug } from "@/lib/tags";
import TagBadge from "@/components/TagBadge";
import TableOfContents from "@/components/TableOfContents";
import AuthorCard from "@/components/AuthorCard";
import type { Metadata } from "next";

export const dynamicParams = false;

export async function generateStaticParams() {
  const slugs = getPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  try {
    const post = await getPostBySlug(slug);
    return {
      title: post.frontmatter.title,
      description: post.frontmatter.description,
    };
  } catch {
    return { title: "Not Found" };
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let post;
  try {
    post = await getPostBySlug(slug);
  } catch {
    notFound();
  }

  return (
    <div className="content-with-sidebar">
      <ViewTransition name={`post-${slug}`}>
        <article>
          <header className="post-header">
            <time>{post.frontmatter.date}</time>
            <h1>{post.frontmatter.title}</h1>
            <p className="description">{post.frontmatter.description}</p>
            <div className="tags">
              {post.frontmatter.tags.map((tag) => (
                <TagBadge key={tag} tag={tag} slug={getTagSlug(tag)} />
              ))}
            </div>
          </header>
          <TableOfContents items={post.toc} />
          <div
            className="prose-neu"
            dangerouslySetInnerHTML={{ __html: post.htmlContent }}
          />
        </article>
      </ViewTransition>
      <aside className="sidebar">
        <AuthorCard />
      </aside>
    </div>
  );
}
