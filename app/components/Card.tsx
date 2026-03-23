import Link from 'next/link'
import React from 'react'

const Card = () => {
  return (
    <div className="group bg-white dark:bg-background-dark/40 border border-slate-100 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <Link href={"/detail"}>
        <div className="relative aspect-square bg-slate-50 dark:bg-slate-900/50 p-6 flex items-center justify-center">
          <img className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300" data-alt="Official artwork of Bulbasaur, a grass type Pokemon" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxFQDAeSPyKux4fC8wt27ks4Vbv1wFjGa1f8MOCvnoyZ1w4trdAAXX05ZH-qG3LnLRIfgWIalsZPRx1dGxUnInZljwmbhkDCQCP9L2mZLe8xJFyD1jEpOGqgg35maz1AxfvTT67tfrsO-7CSTGgfpHeD6Xoo9WQN-G2-Z8gexKlU1WF1g5hLy6VpW9c1wHLbIARZCkFQjtUtvJA7hMvrR68ESmTdWMtwTHA5kjgr6Aes6E2rYJ9t5dMxboFt5EwWMO1zb3DLguGlo" />
          <span className="absolute top-0 right-3 text-xs font-bold text-slate-400">#0001</span>
        </div>
      </Link>
      <div className="p-4">
        <h3 className="text-lg font-bold mb-2">Bulbasaur</h3>
        <div className="flex gap-2">
          <span className="px-2 py-0.5 rounded bg-green-100 text-green-700 text-xs font-bold uppercase tracking-wider">Grass</span>
          <span className="px-2 py-0.5 rounded bg-purple-100 text-purple-700 text-xs font-bold uppercase tracking-wider">Poison</span>
        </div>
      </div>
    </div>
  )
}

export default Card