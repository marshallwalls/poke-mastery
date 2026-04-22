import { useQuery } from '@tanstack/react-query';
import { fetchPokemonDetail } from '../api/pokemon';

export const usePokemon = (name) => {
  return useQuery({
    queryKey: ['pokemon', 'detail', name], // Specific filing cabinet for THIS pokemon
    queryFn: () => fetchPokemonDetail(name),
    staleTime: 1000 * 60 * 60, // Details don't change often, keep for 1 hour!
  });
};