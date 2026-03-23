import React from 'react'
import EqualizerIcon from '@mui/icons-material/Equalizer'

const Stats = () => {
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
                        <div className="h-full bg-primary rounded-full" style={{ width: '78%' }}></div>
                    </div>
                    <span className="text-sm font-bold text-right">78</span>
                </div>
                <div className="stats-grid">
                    <span className="text-sm font-bold text-slate-500 uppercase">Attack</span>
                    <div className="h-3 bg-primary/10 rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full" style={{ width: '84%' }}></div>
                    </div>
                    <span className="text-sm font-bold text-right">84</span>
                </div>
                <div className="stats-grid">
                    <span className="text-sm font-bold text-slate-500 uppercase">Defense</span>
                    <div className="h-3 bg-primary/10 rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full" style={{ width: '78%' }}></div>
                    </div>
                    <span className="text-sm font-bold text-right">78</span>
                </div>
                <div className="stats-grid">
                    <span className="text-sm font-bold text-slate-500 uppercase">Sp. Atk</span>
                    <div className="h-3 bg-primary/10 rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full" style={{ width: '109%' }}></div>
                    </div>
                    <span className="text-sm font-bold text-right">109</span>
                </div>
                <div className="stats-grid">
                    <span className="text-sm font-bold text-slate-500 uppercase">Sp. Def</span>
                    <div className="h-3 bg-primary/10 rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full" style={{ width: '85%' }}></div>
                    </div>
                    <span className="text-sm font-bold text-right">85</span>
                </div>
                <div className="stats-grid">
                    <span className="text-sm font-bold text-slate-500 uppercase">Speed</span>
                    <div className="h-3 bg-primary/10 rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full" style={{ width: '100%' }}></div>
                    </div>
                    <span className="text-sm font-bold text-right">100</span>
                </div>
                <div className="pt-4 border-t border-slate-100 dark:border-slate-700 mt-4 flex justify-between items-center">
                    <span className="text-sm font-bold text-slate-500 uppercase">Total Stats</span>
                    <span className="text-xl font-black text-primary">534</span>
                </div>
            </div>
        </section>
    )
}

export default Stats