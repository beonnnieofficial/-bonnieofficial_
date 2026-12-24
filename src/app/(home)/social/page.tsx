import type { Metadata } from "next";
import { getPosts } from "@/lib/sheets/queries";
import { PostList } from "../_components/post-list";

export const metadata: Metadata = { title: "Social Archive", alternates: { canonical: "/social" } };

export default async function SocialArchivePage() {
  const posts = await getPosts();
  if (posts.length === 0) return <p className="empty-state">เร็ว ๆ นี้ / Coming soon</p>;
  return <PostList posts={posts} />;
}
