import { Authors, allAuthors } from 'contentlayer/generated';
import { MDXLayoutRenderer } from 'pliny/mdx-components';
import AuthorLayout from '@/layouts/AuthorLayout';
import { coreContent } from 'pliny/utils/contentlayer';
import { genPageMetadata } from 'app/seo';
import AboutClient from '@/components/AboutClient';

export const metadata = genPageMetadata({ title: 'About' });

export default function Page() {
  const author = (allAuthors.find((p) => p.slug === 'prodevopsguy') || allAuthors[0]) as Authors;
  const mainContent = coreContent(author);

  return (
    <AuthorLayout content={mainContent}>
      <AboutClient bio={<MDXLayoutRenderer code={author.body.code} />} />
    </AuthorLayout>
  );
}
