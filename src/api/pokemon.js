// This is a "pure" function. It doesn't know about React; 
// it only knows how to fetch data from the web.
export const fetchPokemonList = async ({ pageParam = 0 }) => {
  const limit = 20;
  const offset = pageParam;
  
  const response = await fetch(
    `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`
  );
  
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  
  return response.json();
};

// Fetches the deep details for a single Pokémon
export const fetchPokemonDetail = async (name) => {
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
  if (!response.ok) throw new Error('Detail not found');
  return response.json();
};