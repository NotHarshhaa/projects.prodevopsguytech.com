'use client'

import { Comments as CommentsComponent } from 'pliny/comments'
import { useState } from 'react'
import siteMetadata from '@/data/siteMetadata'

export default function Comments({ slug }: { slug: string }) {
  const [loadComments, setLoadComments] = useState(false)

  if (!siteMetadata.comments?.provider) {
    return null
  }
  return (
    <>
      {loadComments ? (
        <CommentsComponent commentsConfig={siteMetadata.comments} slug={slug} />
      ) : (
        <button
          type="button"
          onClick={() => setLoadComments(true)}
          className="inline-flex items-center justify-center rounded-pill border border-ash bg-parchment px-5 py-2 text-xs font-medium uppercase tracking-tight text-off-black transition-colors hover:bg-periwinkle-mist/30"
        >
          Load Comments
        </button>
      )}
    </>
  )
}
