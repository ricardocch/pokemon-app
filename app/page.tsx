'use client';
import Card from "./components/Card";
import Pagination from "./components/Pagination";
import { Suspense, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { PokemonAPI } from "./types/PokemonAPI";
import { Pokemon } from "./types/Pokemon";



export default function Home() {
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(0)


  const getPokemons = async (page: number = 1) => {
    const limit = 20;
    const offset = (page - 1) * limit;
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`);
    const data: PokemonAPI = await res.json();
    setTotalPages(Math.ceil(data.count / limit));
    const pokemonsWithDetails: Pokemon[] = await Promise.all(
      data.results.map(async (pokemon) => {
        const res = await fetch(pokemon.url);
        const details = await res.json();
        return details;
      })
    );
    return pokemonsWithDetails;
  }

  const onPageChange = (page: number) => {
    setCurrentPage(page);
    getPokemons(page);
  }



  const { data, error, isLoading } = useQuery({
    queryKey: ['pokemons', currentPage],
    queryFn: async () => {
      return getPokemons(currentPage);
    }
  })


  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

      {/*<!-- Pokémon Grid -->*/}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {isLoading && <p>Loading...</p>}
        {error && <p>Error loading pokemons</p>}
        {data?.map((pokemon: Pokemon) => (
          <Suspense key={pokemon.name} fallback={<div>Loading...</div>}>
            <Card name={pokemon.name} id={pokemon.id} types={pokemon.types.map((t) => t.type.name)} image={pokemon.sprites.front_default} />
          </Suspense>
        ))}
      </div>

      <Pagination
        totalPages={totalPages}
        currentPage={currentPage}
        onPageChange={onPageChange}
      />
    </main>
  );
}
