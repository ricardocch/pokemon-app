'use client';
import { Pokemon } from "@/app/types/Pokemon";
import Evolution from "@/app/ui/detail/Evolution";

import Hero from "@/app/ui/detail/Hero";
import Stats from "@/app/ui/detail/Stats";
import { useQuery } from "@tanstack/react-query";

export default  function Detail(props: { params: Promise<{ id: string }> }) {


  
  const getPokemon = async (id: string) => {

    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    let data: Pokemon = await res.json();
    const speciesRes = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${id}`);
    const speciesData = await speciesRes.json();

    data.desc = speciesData.flavor_text_entries;
    data.evolution_chain = speciesData.evolution_chain ? await fetch(speciesData.evolution_chain.url).then(res => res.json()) : undefined;

    return data;
  }
  const { data, error, isLoading } = useQuery({
    queryKey: ['DetailPokemon', ],
    queryFn: async () => {
      const idPokemon = await props.params.then(params => params.id);
      return getPokemon(idPokemon);
    }
  })

  return (

    <main className="max-w-4xl mx-auto px-4 py-8">
      {/*-- Hero Section */}
        <Hero
          name={data?.name || ''}
          id={data?.id || 0}
          types={data?.types.map((t) => t.type.name) || []}
          image={data?.sprites.front_default || ''}
          weight={data?.weight || 0}
          height={data?.height || 0}
          description={data?.desc?.find((entry) => entry.language.name === 'es')?.flavor_text || ''}
        />
      {/* Stats Section */}
        <Stats 
          stats={data?.stats || []}
        />
      {/* Evolution & Info Grid */}
        <Evolution 
          evolutionChain={data?.evolution_chain}
          currentPokemonImage={data?.sprites.front_default}
          currentPokemonName={data?.name}
        />
    </main>
  );
}
