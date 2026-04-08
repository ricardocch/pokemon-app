import { useQuery } from "@tanstack/react-query";
import { getPokemonImage } from "../lib/functions";

export const usePokemonImage = (name: string, currentPokemonName?: string, currentImage?: string) => {
  return useQuery({
    queryKey: ['getPokemonImage', name, currentPokemonName, currentImage],
    queryFn: async () => {
 
      return getPokemonImage(name, currentPokemonName, currentImage);
    }
  })
};