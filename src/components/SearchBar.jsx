import { useState, useEffect } from 'react';

export function SearchBar({ onSearch }) {
  const [input, setInput] = useState('');

  useEffect(() => {
    // 1. Set a timer
    const handler = setTimeout(() => {
      onSearch(input);
    }, 500); // Wait 500ms after the last keystroke

    // 2. Cleanup function: If the user types again before 500ms, 
    // this "kills" the previous timer and starts a new one.
    return () => clearTimeout(handler);
  }, [input, onSearch]);

  return (
    <div style={{ marginBottom: '20px' }}>
      <input
        type="text"
        placeholder="Search Pokémon (e.g. pikachu)"
        value={input}
        onChange={(e) => setInput(e.target.value.toLowerCase())}
        style={{
          padding: '10px',
          width: '100%',
          borderRadius: '8px',
          border: '2px solid #3b4cca', // Pokémon Blue!
          fontSize: '16px'
        }}
      />
    </div>
  );
}