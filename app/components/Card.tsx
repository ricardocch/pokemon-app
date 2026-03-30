import Link from 'next/link'
import React from 'react'
interface CardProps {
  name: string;
  id: number;
  types: string[];
  image: string;
}

const Card = ({ name, id, types, image }: CardProps) => {
  return (
    <div className="group bg-white dark:bg-background-dark/40 border border-slate-100 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <Link href={`/detail/${id}`}>
        <div className="relative aspect-square bg-slate-50 dark:bg-slate-900/50 p-6 flex items-center justify-center cursor-pointer">
          <img className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300" data-alt="Official artwork of Bulbasaur, a grass type Pokemon" src={image} />
          <span className="absolute top-1 right-3 text-xs font-bold text-slate-400">#{id.toString().padStart(4, '0')}</span>
        </div>
      </Link>
      <div className="p-4">
        <h3 className="text-lg font-bold mb-2">{name}</h3>
        <div className="flex gap-2">
          {types.map((type) => (
            <span key={type} className="px-2 py-0.5 rounded bg-green-100 text-green-700 text-xs font-bold uppercase tracking-wider">
              {type}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Card