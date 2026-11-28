import ListLayout from '@/layouts/ListLayout';
import BlogHero from '@/components/BlogHero';
import { allCoreContent, sortPosts } from 'pliny/utils/contentlayer';
import { allBlogs } from 'contentlayer/generated';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import siteMetadata from '@/data/siteMetadata';

const POSTS_PER_PAGE = 6;

export async function generateMetadata(props: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const params = await props.params;
  const page = parseInt(params.page, 10);
  const title =
    Number.isNaN(page) || page === 1
      ? 'DevOps Guides & Technical Articles'
      : `DevOps Guides - Page ${page}`;

  return {
    title,
    description: siteMetadata.description,
    alternates: {
      canonical: './',
      types: {
        'application/rss+xml': `${siteMetadata.siteUrl}/feed.xml`,
      },
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title,
      description: siteMetadata.description,
      url: './',
      siteName: siteMetadata.title,
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      title,
      description: siteMetadata.description,
      card: 'summary_large_image',
    },
  };
}

export const generateStaticParams = async () => {
  const posts = allCoreContent(sortPosts(allBlogs));
  const totalPages = Math.ceil(posts.length / POSTS_PER_PAGE);
  return Array.from({ length: totalPages }, (_, i) => ({ page: (i + 1).toString() }));
};

export default async function Page(props: { params: Promise<{ page: string }> }) {
  const params = await props.params;
  const posts = allCoreContent(sortPosts(allBlogs));
  const pageNumber = parseInt(params.page, 10);
  const totalPages = Math.ceil(posts.length / POSTS_PER_PAGE);

  if (pageNumber <= 0 || pageNumber > totalPages || Number.isNaN(pageNumber)) {
    return notFound();
  }

  const initialDisplayPosts = posts.slice(
    POSTS_PER_PAGE * (pageNumber - 1),
    POSTS_PER_PAGE * pageNumber
  );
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
