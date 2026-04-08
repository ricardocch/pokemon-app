'use client';
import Card from "./components/Card";
import Pagination from "./components/Pagination";
import { Suspense, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { PokemonAPI } from "./types/PokemonAPI";
import { Pokemon } from "./types/Pokemon";
import { getPokemons } from "./lib/actions";



export default function Home() {
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(0)




  const onPageChange = async (page: number) => {
    setCurrentPage(page);
    await getPokemons(page);
  }



  const { data, error, isLoading } = useQuery({
    queryKey: ['pokemons', currentPage],
    queryFn: async () => {
      const data = await getPokemons(currentPage);
      setTotalPages(data.totalPages);
      return data.pokemonsWithDetails;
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
