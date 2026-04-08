import { formatIIntToFloat } from '@/app/utilities/util';
import React from 'react'
interface HeroProps {
    name: string;
    id: number;
    types: string[];
    image: string;
    weight: number;
    height: number;
    description: string;
}
const Hero = ({ name, id, types, image, weight, height, description }: HeroProps) => {
    return (
        <div className="relative flex flex-col md:flex-row gap-8 items-center mb-12">
            <div className="relative w-full md:w-1/2 aspect-square bg-linear-to-br from-primary/5 to-primary/20 rounded-3xl overflow-hidden flex items-center justify-center">
                <img alt={name} className="w-4/5 h-4/5 object-contain z-10" data-alt={`Detailed 3D illustration of ${name} breathing fire`} src={!image ? undefined : image} />
            </div>
            <div className="w-full md:w-1/2 space-y-4 text-center md:text-left">
                <div className="flex flex-col md:flex-row md:items-baseline gap-2 justify-center md:justify-start">
                    <h1 className="text-5xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">{name}</h1>
                    <span className="text-2xl font-bold text-primary/40">#{id.toString().padStart(3, '0')}</span>
                </div>
                <div className="flex gap-3 justify-center md:justify-start">
                    {types.map((type) => (
                        <span key={type} className={`px-2 py-0.5 rounded bg-green-100 text-green-700 text-xs font-bold uppercase tracking-wider`}>
                            {type.toUpperCase()}
                        </span>
                    ))}
                </div>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-lg">
                    {description}
                </p>
                <div className="grid grid-cols-2 gap-4 pt-4">
                    <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-primary/5 shadow-sm">
                        <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">Height</p>
                        <p className="text-xl font-bold">{formatIIntToFloat(height)} m</p>
                    </div>
                    <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-primary/5 shadow-sm">
                        <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">Weight</p>
                        <p className="text-xl font-bold">{formatIIntToFloat(weight)} kg</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Hero