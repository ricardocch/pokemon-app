'use server'

import { Pokemon } from "../types/Pokemon";
import { PokemonAPI } from "../types/PokemonAPI";


export const getPokemons = async (page: number = 1) => {
  const limit = 20;
  const offset = (page - 1) * limit;
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`);
  const data: PokemonAPI = await res.json();

  const pokemonsWithDetails: Pokemon[] = await Promise.all(
    data.results.map(async (pokemon) => {
      const res = await fetch(pokemon.url);
      const details = await res.json();
      return details;
    })
  );
  return { pokemonsWithDetails, totalPages: Math.ceil(data.count / limit) };
}

export const getPokemon = async (id: string) => {
  
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
  let data: Pokemon = await res.json();
  const speciesRes = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${id}`);
  const speciesData = await speciesRes.json();

  data.desc = speciesData.flavor_text_entries;
  data.evolution_chain = speciesData.evolution_chain ? await fetch(speciesData.evolution_chain.url).then(res => res.json()) : undefined;

  return data;
}

export const getPokemonImage = async (name: string | undefined, currentPokemonName?: string, currentImage?: string) => {

    if (!name) return '';
    let image = currentImage;
    if (name != currentPokemonName) {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
        const data = await res.json();
        image = data.sprites.front_default;
    }
    return image;
}