import { useRef } from 'react';
import { Header } from './components/layout/Header.tsx';
import { Footer } from './components/layout/Footer.tsx';
import { SearchForm } from './components/search/SearchForm.tsx';
import { ResultsSection } from './components/results/ResultsSection.tsx';
import { useDateSearch } from './hooks/useDateSearch.ts';
import type { DateSearchRequest } from './types/index.ts';

function App() {
  const { results, isLoading, isLoadingMore, error, searchDates, loadMore, canLoadMore } = useDateSearch();
  const lastRequestRef = useRef<DateSearchRequest | null>(null);

  const handleSearch = (request: DateSearchRequest) => {
    lastRequestRef.current = request;
    searchDates(request);
  };

  const handleLoadMore = () => {
    if (lastRequestRef.current) {
      loadMore(lastRequestRef.current);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 w-full max-w-2xl mx-auto px-4 py-8 space-y-8">
        <SearchForm onSearch={handleSearch} isLoading={isLoading} />
        <ResultsSection
          results={results}
          isLoading={isLoading}
          isLoadingMore={isLoadingMore}
          error={error}
          canLoadMore={canLoadMore}
          onLoadMore={handleLoadMore}
        />
      </main>

      <Footer />
    </div>
  );
}

export default App;
