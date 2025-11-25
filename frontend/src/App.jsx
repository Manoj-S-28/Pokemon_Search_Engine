import React, { useState } from 'react';
import PokemonCard from './components/PokemonCard';

export default function App() {
  const [q, setQ] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function search(e) {
    e.preventDefault();
    if (!q) return setError('Enter a Pokémon name');

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch(`http://localhost:4000/api/pokemon/${q}`);
      const json = await res.json();
      if (!res.ok) throw new Error(json.error);
      setResult(json);
    } catch (err) {
      setError(err.message || 'Error');
    }
    setLoading(false);
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Pokemon</h1>
        <p className="sub">Search Pokémon by name (e.g., pikachu, bulbasaur)</p>
      </header>

      <form className="search-form" onSubmit={search}>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Enter Pokémon name..."
        />
        <button type="submit">Search</button>
      </form>

      {loading && <div className="info">Loading...</div>}
      {error && <div className="error">{error}</div>}

      {result?.data && (
        <PokemonCard payload={result.data} cached={result.cached} />
      )}

      <footer className="foot">
        <small>PokeAPI + Cached backend</small>
      </footer>
    </div>
  );
}
