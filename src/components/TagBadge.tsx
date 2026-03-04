import Link from "next/link";

export default function TagBadge({
  tag,
  slug,
  count,
}: {
  tag: string;
  slug: string;
  count?: number;
}) {
  return (
    <Link href={`/tags/${slug}`} className="tag-badge">
      {tag}
      {count != null && <span className="tag-badge-count">({count})</span>}
    </Link>
  );
}
