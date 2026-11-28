import { allCoreContent, sortPosts } from 'pliny/utils/contentlayer';
import { allBlogs } from 'contentlayer/generated';
import ListLayout from '@/layouts/ListLayout';
import BlogHero from '@/components/BlogHero';
import { genPageMetadata } from 'app/seo';

const POSTS_PER_PAGE = 6;

export const metadata = genPageMetadata({
  title: 'DevOps Guides & Technical Articles',
});

export default function BlogPage() {
  const posts = allCoreContent(sortPosts(allBlogs));
  const pageNumber = 1;
  const totalPages = Math.ceil(posts.length / POSTS_PER_PAGE);
  const initialDisplayPosts = posts.slice(0, POSTS_PER_PAGE * pageNumber);
  const pagination = {
    currentPage: pageNumber,
    totalPages,
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      <BlogHero />
      <ListLayout
        posts={posts}
        initialDisplayPosts={initialDisplayPosts}
        pagination={pagination}
        title=""
      />
    </div>
  );
}
