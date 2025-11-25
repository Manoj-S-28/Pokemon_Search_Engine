import React from 'react';

function TypePill({ type }) {
  return <span className="type-pill">{type.type.name}</span>;
}

export default function PokemonCard({ payload, cached }) {
  if (!payload) return null;

  const { id, name, sprites, types, stats, abilities, height, weight, base_experience, species } = payload;
  const image =
    sprites.other?.['official-artwork']?.front_default ||
    sprites.front_default;

  return (
    <article className="card">
      <div className="card-left">
        <img src={image} alt={name} className="poke-img" />
        <div className="meta">
          <strong>#{id} {name}</strong>

          <div className="tags">
            {types.map(t => <TypePill key={t.slot} type={t} />)}
          </div>

          <div className="cached">{cached ? 'cached' : 'fresh'}</div>
        </div>
      </div>

      <div className="card-right">
        <div className="stats">
          {stats.map(s => (
            <div className="stat-row" key={s.stat.name}>
              <div className="stat-name">{s.stat.name}</div>
              <div className="stat-val">{s.base_stat}</div>
            </div>
          ))}
        </div>

        <div className="info-block">
          <div><strong>Height:</strong> {height}</div>
          <div><strong>Weight:</strong> {weight}</div>
          <div><strong>Base XP:</strong> {base_experience}</div>
        </div>

        <div className="info-block">
          <strong>Abilities</strong>
          <ul>
            {abilities.map(a => (
              <li key={a.ability.name}>
                {a.ability.name}{a.is_hidden ? ' (hidden)' : ''}
              </li>
            ))}
          </ul>
        </div>

        {species?.flavor_text_entries && (
          <div className="flavor">
            <strong>Flavor:</strong>
            <p>{
              (species.flavor_text_entries.find(f => f.language.name === 'en') || {})
                .flavor_text
            }</p>
          </div>
        )}
      </div>
    </article>
  );
}
