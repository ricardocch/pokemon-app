import React, { use } from 'react'
import EqualizerIcon from '@mui/icons-material/Equalizer'
import { Stat } from '@/app/types/Pokemon';
interface StatsProps { 
    stats: Stat[];
}
const Stats = ({ stats }: StatsProps) => {

  const data = {
    hp: stats.find(s => s.stat.name === 'hp')?.base_stat || 0,
    attack: stats.find(s => s.stat.name === 'attack')?.base_stat || 0,
    defense: stats.find(s => s.stat.name === 'defense')?.base_stat || 0,
    'sp.atk': stats.find(s => s.stat.name === 'special-attack')?.base_stat || 0,
    'sp.def': stats.find(s => s.stat.name === 'special-defense')?.base_stat || 0,
    speed: stats.find(s => s.stat.name === 'speed')?.base_stat || 0,
    total: stats.reduce((acc, stat) => acc + stat.base_stat, 0)
  }
  
    return (
        <section className="mb-12">
            <div className="flex items-center gap-2 mb-6">
                <EqualizerIcon className="text-primary" />
                <h3 className="text-2xl font-bold">Base Stats</h3>
            </div>
            <div className="bg-white dark:bg-slate-800 p-6 md:p-8 rounded-3xl border border-primary/5 shadow-sm space-y-6">
                <div className="stats-grid">
                    <span className="text-sm font-bold text-slate-500 uppercase">HP</span>
                    <div className="h-3 bg-primary/10 rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full" style={{ width: `${data?.hp || 0}%` }}></div>
                    </div>
                    <span className="text-sm font-bold text-right">{data?.hp || 0}</span>
                </div>
                <div className="stats-grid">
                    <span className="text-sm font-bold text-slate-500 uppercase">Attack</span>
                    <div className="h-3 bg-primary/10 rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full" style={{ width: `${data?.attack || 0}%` }}></div>
                    </div>
                    <span className="text-sm font-bold text-right">{data?.attack || 0}</span>
                </div>
                <div className="stats-grid">
                    <span className="text-sm font-bold text-slate-500 uppercase">Defense</span>
                    <div className="h-3 bg-primary/10 rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full" style={{ width: `${data?.defense || 0}%` }}></div>
                    </div>
                    <span className="text-sm font-bold text-right">{data?.defense || 0}</span>
                </div>
                <div className="stats-grid">
                    <span className="text-sm font-bold text-slate-500 uppercase">Sp. Atk</span>
                    <div className="h-3 bg-primary/10 rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full" style={{ width: `${data?.['sp.atk'] || 0}%` }}></div>
                    </div>
                    <span className="text-sm font-bold text-right">{data?.['sp.atk'] || 0}</span>
                </div>
                <div className="stats-grid">
                    <span className="text-sm font-bold text-slate-500 uppercase">Sp. Def</span>
                    <div className="h-3 bg-primary/10 rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full" style={{ width: `${data?.['sp.def'] || 0}%` }}></div>
                    </div>
                    <span className="text-sm font-bold text-right">{data?.['sp.def'] || 0}</span>
                </div>
                <div className="stats-grid">
                    <span className="text-sm font-bold text-slate-500 uppercase">Speed</span>
                    <div className="h-3 bg-primary/10 rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full" style={{ width: `${data?.speed || 0}%` }}></div>
                    </div>
                    <span className="text-sm font-bold text-right">{data?.speed || 0}</span>
                </div>
                <div className="pt-4 border-t border-slate-100 dark:border-slate-700 mt-4 flex justify-between items-center">
                    <span className="text-sm font-bold text-slate-500 uppercase">Total Stats</span>
                    <span className="text-xl font-black text-primary">{data?.total || 0}</span>
                </div>
            </div>
        </section>
    )
}

export default Stats