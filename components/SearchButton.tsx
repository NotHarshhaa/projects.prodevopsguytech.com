import { AlgoliaButton } from 'pliny/search/AlgoliaButton'
import { KBarButton } from 'pliny/search/KBarButton'
import siteMetadata from '@/data/siteMetadata'
import { Search } from 'lucide-react'

const SearchButton = () => {
  if (
    siteMetadata.search &&
    (siteMetadata.search.provider === 'algolia' || siteMetadata.search.provider === 'kbar')
  ) {
    const SearchButtonWrapper =
      siteMetadata.search.provider === 'algolia' ? AlgoliaButton : KBarButton

    return (
      <SearchButtonWrapper
        aria-label="Search"
        title="Search guides (Ctrl+K / Cmd+K)"
        className="inline-flex size-9 items-center justify-center rounded-pill border border-ash bg-transparent text-smoke transition-colors hover:bg-ash/20 hover:text-lake-blue"
      >
        <Search className="h-4 w-4" />
      </SearchButtonWrapper>
    )
  }

  return null
}

export default SearchButton
