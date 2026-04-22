import { usePokemon } from '../hooks/usePokemon';
import { useFavoriteStore } from '../store/useFavoriteStore';
import { useTheme } from '../context/useTheme';
import { Star } from 'lucide-react';

export function PokemonCard({ name }) {
  const { data, isLoading, isError } = usePokemon(name);
  const { theme } = useTheme();

  const favorites = useFavoriteStore((state) => state.favorites);
  const toggleFavorite = useFavoriteStore((state) => state.toggleFavorite);

  const isFavorite = favorites.includes(name);

  const getCardStyle = () => {
    if (theme === 'gameboy') return {
      bg: '#9bbc0f',
      border: '3px solid #306230',
      text: '#0f380f',
      tag: '#306230',
      tagText: '#9bbc0f'
    };
    if (theme === 'dark') return {
      bg: '#2d2d2d',
      border: '2px solid #444',
      text: '#fff',
      tag: '#444',
      tagText: '#bbb'
    };
    return {
      bg: '#f9f9f9',
      border: '2px solid #ccc',
      text: '#000',
      tag: '#eee',
      tagText: '#666'
    };
  };

  const colors = getCardStyle();

  if (isLoading) return <h3 style={{ height: '150px' }}>Loading...</h3>;
  if (isError) return null; // If one fails, we just won't show it

  return (
    <div style={{
      border: colors.border,
      borderRadius: theme === 'gameboy' ? '0px' : '10px', // GameBoy is boxy!
      padding: '10px',
      textAlign: 'center',
      backgroundColor: colors.bg,
      color: colors.text,
      position: 'relative', // So we can position the star
      boxShadow: theme === 'gameboy' ? '4px 4px 0px #306230' : 'none', // Retro shadow
      transition: 'all 0.3s ease' // Optional: makes the color swap smooth!
    }}>
      {/* 3. The Star Button */}
      <button
        onClick={() => toggleFavorite(name)}
        style={{
          position: 'absolute',
          top: '5px',
          right: '5px',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color: isFavorite ? '#ffcb05' : '#ccc'
        }}
      >
        <Star fill={isFavorite ? "#ffcb05" : "none"} size={20} />
      </button>

      <img 
        src={data.sprites.front_default} 
        alt={name} 
        style={{ width: '80px', height: '80px' }}
      />
      <h3 style={{ textTransform: 'capitalize', margin: '5px 0' }}>{name}</h3>

      <div style={{ display: 'flex', gap: '5px', justifyContent: 'center' }}>
        {data.types.map(t => (
          <span key={t.type.name} style={{
            fontSize: '10px',
            background: colors.bg,
            color: colors.text,
            padding: '2px 5px',
            borderRadius: '4px'
          }}>
            {t.type.name}
          </span>
        ))}
      </div>
    </div>
  );
}