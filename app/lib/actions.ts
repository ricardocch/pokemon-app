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
    return {pokemonsWithDetails,totalPages:Math.ceil(data.count / limit)};
  }