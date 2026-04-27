import { useState, useCallback, useMemo } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { usePokemonList } from './hooks/usePokemonList';
import { PokemonCard } from './components/PokemonCard'; // Import the new card
import { SearchBar } from './components/SearchBar';
import { useFavoriteStore } from './store/useFavoriteStore';
import { ThemeToggle } from './components/ThemeToggle';
import { useTheme } from './context/useTheme';

const queryClient = new QueryClient();

function MainContent() {
  const [searchTerm, setSearchTerm] = useState('');
  const [showFavorites, setShowFavorites] = useState(false);
  const [isSorted, setIsSorted] = useState(false);
  const { theme } = useTheme();

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage
  } = usePokemonList();
  const favorites = useFavoriteStore((state) => state.favorites);
  const handleSearch = useCallback((term) => {
    setSearchTerm(term);
  }, []);
  const displayedFavorites = useMemo(() => {
    //console.log("Memo sorting logic triggered!");
    if (!isSorted) return favorites;

    return [...favorites].sort((a, b) => a.localeCompare(b));
  }, [favorites, isSorted]);

  return (
    <main>
      <SearchBar onSearch={handleSearch} />

      {/* 1. The Checkbox UI */}
      <div style={{ marginBottom: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
        {/* Toggle 1: Show Favorites */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <input
            type="checkbox"
            id="fav-toggle"
            checked={showFavorites}
            onChange={(e) => setShowFavorites(e.target.checked)}
          />
          <label htmlFor='fav-toggle' style={{ fontWeight: 'bold', color: theme === 'dark' ? '#7f9fff' : '#3b4cca' }}>
            Show My Favorites ({favorites.length})
          </label>
        </div>

        {/* Toggle 2: Alphabetical Sort (Only shows when favorites is active) */}
        {showFavorites && (
          <div style={{ display: 'flex', alignTeams: 'center', gap: '10px', marginLeft: '20px' }}>
            <input
              type="checkbox"
              id="sort-toggle"
              checked={isSorted}
              onChange={(e) => setIsSorted(e.target.checked)}
            />
            <label htmlFor='sort-toggle' style={{ fontSize: '14px', color: theme === 'dark' ? '#bbb' : '#555' }}>
              Sort A-Z
            </label>
          </div>
        )}
      </div>

      {/* 2. The Conditional Channel Switching */}
      {searchTerm ? (
        // If searching, just show the one card
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <PokemonCard name={searchTerm} />
        </div>
      ) : showFavorites ? (
        // CHANNEL 2: The DVR (Favorites)
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
          gap: '16px'
        }}>
          {displayedFavorites.length > 0 ? (
            displayedFavorites.map((name) => (
              <PokemonCard key={name} name={name} />
            ))
          ) : (
            <p>You haven't starred any Pokémon yet!</p>
          )}
        </div>
      ) : (
        // CHANNEL 1: The Live Feed (All Pokemon)
        <>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', 
            gap: '16px' 
          }}>
            {data?.pages.map((page) =>
              page.results.map((pokemon) => (
                <PokemonCard key={pokemon.name} name={pokemon.name} />
              ))
            )}
          </div>

          {/* THE LOAD MORE SECTION */}
          <div style={{ textAlign: 'center', marginTop: '30px' }}>
            <button
              onClick={() => fetchNextPage()}
              disabled={!hasNextPage || isFetchingNextPage}
              style={{
                padding: '10px 20px',
                fontSize: '16px',
                cursor: hasNextPage ? 'pointer' : 'not-allowed',
                backgroundColor: '#3b4cca',
                color: 'white',
                border: 'none',
                borderRadius: '5px'
              }}
            >
              {isFetchingNextPage
                ? 'Loading more...'
                : hasNextPage
                  ? 'Load More Pokemon'
                  : 'Nothing more to load'}
            </button>
          </div>
        </>
      )}
    </main>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 style={{ color: '#ffcb05', WebkitTextStroke: '1px #3b4cca' }}>
            Poké-Mastery
          </h1>
          <ThemeToggle />
        </header>
        <MainContent />
      </div>
    </QueryClientProvider>
  );
}

export default App;