import { getAllPosts } from "@/lib/posts";
import PostCard from "@/components/PostCard";

export default async function HomePage() {
  const posts = await getAllPosts();

  return (
    <div>
      <h1 className="page-title">記事一覧</h1>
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
