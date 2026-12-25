import type { Metadata } from "next";
import { T } from "@/components/ui/t";
import { getPosts } from "@/lib/sheets/queries";
import { PostList } from "../_components/post-list";

export const metadata: Metadata = { title: "Social Archive", alternates: { canonical: "/social" } };

export default async function SocialArchivePage() {
  const posts = await getPosts();
  if (posts.length === 0) return <p className="empty-state"><T th="เร็ว ๆ นี้" en="Coming soon" /></p>;
  return <PostList posts={posts} />;
}
