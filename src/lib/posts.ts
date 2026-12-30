import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeStringify from "rehype-stringify";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode from "rehype-pretty-code";
import { visit } from "unist-util-visit";
import { toString } from "hast-util-to-string";
import type { Root, Element, Text } from "hast";
import { getTagSlug } from "./tags";
import type { PostFrontmatter, Post, PostMeta, TagInfo, TocItem } from "./types";

const postsDirectory = path.join(process.cwd(), "content/posts");

export function getPostSlugs(): string[] {
  if (!fs.existsSync(postsDirectory)) return [];
  return fs
    .readdirSync(postsDirectory)
    .filter((file) => file.endsWith(".md"))
    .map((file) => file.replace(/\.md$/, ""));
}

function rehypeHandwrittenMemos() {
  return (tree: Root) => {
    const processChildren = (parent: Root | Element) => {
      let index = 0;
      while (index < parent.children.length) {
        const node = parent.children[index];
        if (node.type === "element") {
          if (!["a", "code", "pre"].includes(node.tagName)) processChildren(node);
          index += 1;
          continue;
        }
        if (node.type !== "text") {
          index += 1;
          continue;
        }

        const textNode = node as Text;
        const pattern = /\[([^\]]+)\]\{([^}]+)\}/g;
        const replacements: (Text | Element)[] = [];
        let previousIndex = 0;
        let match: RegExpExecArray | null;
        while ((match = pattern.exec(textNode.value))) {
          if (match.index > previousIndex) {
            replacements.push({ type: "text", value: textNode.value.slice(previousIndex, match.index) });
          }
          replacements.push({
            type: "element",
            tagName: "button",
            properties: {
              type: "button",
              className: ["handwritten-memo-trigger"],
              "data-memo-trigger": "true",
              "data-memo-term": match[1],
              "data-memo-body": match[2],
              "aria-label": `メモ：${match[1]}`,
              "aria-expanded": "false",
            },
            children: [
              { type: "text", value: match[1] },
              {
                type: "element",
                tagName: "span",
                properties: { className: ["handwritten-memo-pencil"], "aria-hidden": "true" },
                children: [{ type: "text", value: "✎" }],
              },
            ],
          });
          previousIndex = pattern.lastIndex;
        }
        if (previousIndex === 0) {
          index += 1;
          continue;
        }
        if (previousIndex < textNode.value.length) {
          replacements.push({ type: "text", value: textNode.value.slice(previousIndex) });
        }
        parent.children.splice(index, 1, ...replacements);
        index += replacements.length;
      }
    };

    processChildren(tree);
  };
}

function rehypeExtractToc(headings: TocItem[]) {
  return () => (tree: Root) => {
    visit(tree, "element", (node: Element) => {
      if (node.tagName === "h2" || node.tagName === "h3") {
        const id = (node.properties?.id as string) ?? "";
        const text = toString(node);
        const level = node.tagName === "h2" ? 2 : 3;
        if (id && text) {
          headings.push({ id, text, level });
        }
      }
    });
  };
}

export async function renderMarkdown(
  content: string,
): Promise<{ html: string; toc: TocItem[] }> {
  const toc: TocItem[] = [];
  const result = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeSlug)
    .use(rehypeAutolinkHeadings, { behavior: "wrap" })
    .use(rehypeHandwrittenMemos)
    .use(rehypeExtractToc(toc))
    .use(rehypePrettyCode, {
      theme: "github-light",
      keepBackground: true,
    })
    .use(rehypeStringify, { allowDangerousHtml: true })
    .process(content);
  return { html: result.toString(), toc };
}

export async function getPostBySlug(slug: string): Promise<Post> {
  const filePath = path.join(postsDirectory, `${slug}.md`);
  const fileContents = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(fileContents);
  const frontmatter = data as PostFrontmatter;
  const { html: htmlContent, toc } = await renderMarkdown(content);
  return { slug, frontmatter, content, htmlContent, toc };
}

export async function getAllPosts(): Promise<Post[]> {
  const slugs = getPostSlugs();
  const posts = await Promise.all(slugs.map((slug) => getPostBySlug(slug)));
  return posts.sort(
    (a, b) =>
      new Date(b.frontmatter.date).getTime() -
      new Date(a.frontmatter.date).getTime()
  );
}

export async function getAllTags(): Promise<TagInfo[]> {
  const posts = await getAllPosts();
  const tagMap = new Map<string, number>();
  for (const post of posts) {
    for (const tag of post.frontmatter.tags) {
      tagMap.set(tag, (tagMap.get(tag) || 0) + 1);
    }
  }
  return Array.from(tagMap.entries())
    .map(([name, count]) => ({ name, slug: getTagSlug(name), count }))
    .sort((a, b) => b.count - a.count);
}

export async function getPostsByTag(tag: string): Promise<Post[]> {
  const posts = await getAllPosts();
  return posts.filter((post) => post.frontmatter.tags.includes(tag));
}

export async function getAllPostMeta(): Promise<PostMeta[]> {
  const posts = await getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
    title: post.frontmatter.title,
    date: post.frontmatter.date,
    description: post.frontmatter.description,
    tags: post.frontmatter.tags,
  }));
}
