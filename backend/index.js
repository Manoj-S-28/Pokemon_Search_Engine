const express = require('express');
const fetch = require('node-fetch');
const LRU = require('lru-cache');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;
const CACHE_TTL = parseInt(process.env.CACHE_TTL_SECONDS || '3600', 10) * 1000;
const MAX_ENTRIES = parseInt(process.env.MAX_CACHE_ENTRIES || '500', 10);

const cache = new LRU({
  max: MAX_ENTRIES,
  ttl: CACHE_TTL,
});


async function fetchFromPokeAPI(name) {
  const lower = String(name).toLowerCase().trim();
  const base = 'https://pokeapi.co/api/v2';

  const pResp = await fetch(`${base}/pokemon/${encodeURIComponent(lower)}`);
  if (!pResp.ok) {
    const errText = await pResp.text();
    const status = pResp.status || 500;
    const message = `PokeAPI returned ${status}: ${errText}`;
    const err = new Error(message);
    err.status = status;
    throw err;
  }
  const pJson = await pResp.json();

  let species = null;
  try {
    const sResp = await fetch(pJson.species.url);
    if (sResp.ok) species = await sResp.json();
  } catch {}

  let evolution = null;
  try {
    if (species?.evolution_chain?.url) {
      const eResp = await fetch(species.evolution_chain.url);
      if (eResp.ok) evolution = await eResp.json();
    }
  } catch {}

  return {
    id: pJson.id,
    name: pJson.name,
    height: pJson.height,
    weight: pJson.weight,
    base_experience: pJson.base_experience,
    sprites: pJson.sprites,
    types: pJson.types.map(t => ({ slot: t.slot, type: t.type })),
    abilities: pJson.abilities.map(a => ({
      ability: a.ability,
      is_hidden: a.is_hidden,
      slot: a.slot
    })),
    stats: pJson.stats.map(s => ({
      stat: s.stat,
      base_stat: s.base_stat,
      effort: s.effort
    })),
    species,
    evolution,
    raw: pJson
  };
}


app.get('/api/pokemon/:name', async (req, res) => {
  try {
    const name = req.params.name;
    const key = `pokemon:${name.toLowerCase()}`;

    if (cache.has(key)) {
      return res.json({ cached: true, data: cache.get(key) });
    }

    const data = await fetchFromPokeAPI(name);
    cache.set(key, data);
    res.json({ cached: false, data });
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message });
  }
});

app.get('/api/health', (req, res) => {
  res.json({ ok: true, cache_size: cache.size });
});

app.listen(PORT, () => {
  console.log(`Pokedex backend running at http://localhost:${PORT}`);
});
