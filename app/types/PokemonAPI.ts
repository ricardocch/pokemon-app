export interface PokemonAPI {
    count:    number;
    next:     string;
    previous: null;
    results:  ResultPokeAPI[];
}

export interface ResultPokeAPI {
    name: string;
    url:  string;
}

