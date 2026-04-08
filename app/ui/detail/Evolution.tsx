import React from 'react'
import AccountTreeIcon from '@mui/icons-material/AccountTree'
import DoubleArrowIcon from '@mui/icons-material/DoubleArrow'
import { EvolutionChain, Pokemon } from '@/app/types/Pokemon';
import { useQuery } from '@tanstack/react-query';
import { usePokemonImage } from '@/app/hooks/usePokemonImage';
import Link from 'next/link';

interface EvolutionProps {
    evolutionChain: EvolutionChain | undefined;
    currentPokemonImage?: string;
    currentPokemonName?: string;
}

const Evolution = ({ evolutionChain, currentPokemonImage, currentPokemonName }: EvolutionProps) => {

    const { data: firstPokemonImage } = usePokemonImage(evolutionChain?.chain?.species?.name || '', currentPokemonName, currentPokemonImage);
    const { data: secondPokemonImage } = usePokemonImage(evolutionChain?.chain?.evolves_to[0]?.species?.name || '' || '', currentPokemonName, currentPokemonImage);
    const { data: thirdPokemonImage } = usePokemonImage(evolutionChain?.chain?.evolves_to[0]?.evolves_to[0]?.species?.name || '', currentPokemonName, currentPokemonImage);


    return (
        <section>
            <div className="flex items-center gap-2 mb-6">
                <AccountTreeIcon className="text-primary" />
                <h3 className="text-2xl font-bold">Evolution</h3>
            </div>
            <div className="bg-white dark:bg-slate-800 p-10 md:p-16 rounded-3xl border border-primary/5 shadow-sm flex flex-col md:flex-row gap-8 items-center justify-center">
                <div className="flex flex-col items-center gap-4 group cursor-pointer">
                    <Link href={`/detail/${evolutionChain?.chain?.species?.name}`} className='text-center'>
                        <div className={evolutionChain?.chain?.species?.name === currentPokemonName ? "size-40 bg-primary/20 rounded-full p-4 ring-4 ring-primary ring-offset-4 dark:ring-offset-slate-800 mb-4" : "size-32 bg-primary/5 rounded-full p-4 group-hover:bg-primary/10 transition-colors"}>
                            <img alt={evolutionChain?.chain?.species?.name} className="w-full h-full object-contain" data-alt="Sprite of {evolutionChain?.chain?.species?.name}" src={firstPokemonImage} />
                        </div>

                        <span className={evolutionChain?.chain?.species?.name === currentPokemonName ? "text-sm font-bold uppercase tracking-widest text-primary" : "text-sm font-bold uppercase tracking-widest"}>{evolutionChain?.chain?.species?.name}</span>
                    </Link>
                </div>
                <DoubleArrowIcon className="text-slate-300 text-3xl rotate-90 md:rotate-0" />
                <div className="flex flex-col items-center gap-4 group cursor-pointer">
                    <Link href={`/detail/${evolutionChain?.chain?.evolves_to[0]?.species?.name}`} className='text-center'>
                        <div className={evolutionChain?.chain?.evolves_to[0]?.species?.name === currentPokemonName ? "size-40 bg-primary/20 rounded-full p-4 ring-4 ring-primary ring-offset-4 dark:ring-offset-slate-800 mb-4" : "size-32 bg-primary/5 rounded-full p-4 group-hover:bg-primary/10 transition-colors"}>
                            <img alt={evolutionChain?.chain?.evolves_to[0]?.species?.name} className="w-full h-full object-contain" data-alt="Sprite of {evolutionChain?.chain?.evolves_to[0]?.species?.name}" src={secondPokemonImage} />
                        </div>

                        <span className={evolutionChain?.chain?.evolves_to[0]?.species?.name === currentPokemonName ? "text-sm font-bold uppercase tracking-widest text-primary" : "text-sm font-bold uppercase tracking-widest"}>{evolutionChain?.chain?.evolves_to[0]?.species?.name}</span>
                    </Link>
                </div>
                {evolutionChain?.chain?.evolves_to[0]?.evolves_to[0]?.species?.name && (
                    <>

                        <DoubleArrowIcon className="text-slate-300 text-3xl rotate-90 md:rotate-0" />
                        <div className="flex flex-col items-center gap-4 group cursor-pointer">
                            <Link className='text-center' href={`/detail/${evolutionChain?.chain?.evolves_to[0]?.evolves_to[0]?.species?.name}`}>
                                <div className={evolutionChain?.chain?.evolves_to[0]?.evolves_to[0]?.species?.name === currentPokemonName ? "size-40 bg-primary/20 rounded-full p-4 ring-4 ring-primary ring-offset-4 dark:ring-offset-slate-800 mb-4" : "size-32 bg-primary/5 rounded-full p-4 group-hover:bg-primary/10 transition-colors"}>
                                    <img alt={evolutionChain?.chain?.evolves_to[0]?.evolves_to[0]?.species?.name} className="w-full h-full object-contain" data-alt="Sprite of {evolutionChain?.chain?.evolves_to[0]?.evolves_to[0]?.species?.name}" src={thirdPokemonImage} />
                                </div>

                                <span className={evolutionChain?.chain?.evolves_to[0]?.evolves_to[0]?.species?.name === currentPokemonName ? "text-sm font-bold uppercase tracking-widest text-primary" : "text-sm font-bold uppercase tracking-widest"}>{evolutionChain?.chain?.evolves_to[0]?.evolves_to[0]?.species?.name}</span>
                            </Link>
                        </div>
                    </>
                )}
            </div>
        </section>
    )
}

export default Evolution;