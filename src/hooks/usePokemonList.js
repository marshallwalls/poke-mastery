import { useInfiniteQuery } from '@tanstack/react-query';
import { fetchPokemonList } from '../api/pokemon';

export const usePokemonList = () => {
  return useInfiniteQuery({
    queryKey: ['pokemon', 'list'], // The "Filing Cabinet" label
    queryFn: fetchPokemonList,     // The "How-to" instructions
    initialPageParam: 0,
    getNextPageParam: (lastPage) => {
      // The PokeAPI tells us what the "next" URL is. 
      // we extract the "offset" number from it.
      if (!lastPage.next) return undefined;
      const url = new URL(lastPage.next);
      return url.searchParams.get('offset');
    },
  });
};