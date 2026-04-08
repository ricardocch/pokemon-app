export const getPokemonImage = async (name: string, currentPokemonName?: string, currentImage?: string) => {

    if (!name) return undefined;
    let image = currentImage;
    if (name != currentPokemonName) {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
        const data = await res.json();
        image = data.sprites.front_default;
    }
    return image;
}