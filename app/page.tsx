import { allCoreContent, sortPosts } from "pliny/utils/contentlayer";
import { allBlogs } from "contentlayer/generated";
import HomeClient from "@/components/HomeClient";

const MAX_POSTS = 3;

export default function Page() {
  const posts = allCoreContent(sortPosts(allBlogs));
  const displayedPosts = posts.slice(0, MAX_POSTS);

  return <HomeClient displayedPosts={displayedPosts} />;
}
