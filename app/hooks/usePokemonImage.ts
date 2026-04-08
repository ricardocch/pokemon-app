import { useQuery } from "@tanstack/react-query";
import { getPokemonImage } from "../lib/actions";

export const usePokemonImage =  (name: string, currentPokemonName?: string, currentImage?: string) => {
  return useQuery({
    queryKey: ['getPokemonImage'+name, name, currentPokemonName, currentImage],
    queryFn: () => getPokemonImage(name, currentPokemonName, currentImage)
  })
};