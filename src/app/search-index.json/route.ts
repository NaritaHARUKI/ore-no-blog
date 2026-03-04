import { getAllPostMeta } from "@/lib/posts";

export const dynamic = "force-static";

export async function GET() {
  const posts = await getAllPostMeta();
  return Response.json(posts);
}
