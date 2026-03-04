export interface PostFrontmatter {
  title: string;
  date: string;
  description: string;
  tags: string[];
}

export interface TocItem {
  id: string;
  text: string;
  level: number;
}

export interface Post {
  slug: string;
  frontmatter: PostFrontmatter;
  content: string;
  htmlContent: string;
  toc: TocItem[];
}

export interface PostMeta {
  slug: string;
  title: string;
  date: string;
  description: string;
  tags: string[];
}

export interface TagInfo {
  name: string;
  slug: string;
  count: number;
}
