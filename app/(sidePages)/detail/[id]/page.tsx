'use server'
import { getPokemon, getPokemonImage } from "@/app/lib/actions";
import Evolution from "@/app/ui/detail/Evolution";
import Hero from "@/app/ui/detail/Hero";
import Stats from "@/app/ui/detail/Stats";

interface DetailProps {
  params:  Promise<{ id: string }> ;
}

export default async function Detail({ params }: DetailProps) {
  const data = await getPokemon((await params).id);

  const firstPokemonName = data.evolution_chain?.chain?.species?.name || '';
  const secondPokemonName = data.evolution_chain?.chain?.evolves_to[0]?.species?.name || '';
  const thirdPokemonName = data.evolution_chain?.chain?.evolves_to[0]?.evolves_to[0]?.species?.name || '';

  const [firstPokemonImage, secondPokemonImage, thirdPokemonImage] = await Promise.all([
    getPokemonImage(firstPokemonName, data.name, data.sprites.front_default),
    getPokemonImage(secondPokemonName, data.name, data.sprites.front_default),
    getPokemonImage(thirdPokemonName, data.name, data.sprites.front_default),
  ]);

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
        description={
          data?.desc?.find((entry) => entry.language.name === 'es')?.flavor_text || ''
        }
      />
      {/* Stats Section */}
      <Stats stats={data?.stats || []} />
      {/* Evolution & Info Grid */}
      <Evolution
        evolutionChain={data?.evolution_chain}
        currentPokemonImage={data?.sprites.front_default}
        currentPokemonName={data?.name}
        firstPokemonImage={firstPokemonImage}
        secondPokemonImage={secondPokemonImage}
        thirdPokemonImage={thirdPokemonImage}
      />
    </main>
  );
}
