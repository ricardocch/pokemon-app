import React from 'react'

const Hero = () => {
    return (
        <div className="relative flex flex-col md:flex-row gap-8 items-center mb-12">
            <div className="relative w-full md:w-1/2 aspect-square bg-gradient-to-br from-primary/5 to-primary/20 rounded-3xl overflow-hidden flex items-center justify-center">
                <img alt="Charizard Artwork" className="w-4/5 h-4/5 object-contain z-10" data-alt="Detailed 3D illustration of Charizard breathing fire" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBUVZ7uQF1ZF7cRkb9dqRG1BdyzHjB0qsNOB-lRlCbmRF3HYMwEWGWIBuhZeVibb-6ZHglwuhCwh4OtnZCa2wosi8yEnjqu1XVjyGPCyKllMt7cE1okUMmCoTCEIMQ9ExlQ_niGxbVqE19g90Vzp91vjjid2aoaOdx8UBsjkBcq4k59wDfoleaZ0buWN2QEfnV2xOx0QcPpnd6w-ed8aEYe3As7nIXr5WjKsSBO8mI5SXEjO6XOegQfKU1ckQ8pw1S1OjfrUgCRfdE" />
            </div>
            <div className="w-full md:w-1/2 space-y-4 text-center md:text-left">
                <div className="flex flex-col md:flex-row md:items-baseline gap-2 justify-center md:justify-start">
                    <h1 className="text-5xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">Charizard</h1>
                    <span className="text-2xl font-bold text-primary/40">#0006</span>
                </div>
                <div className="flex gap-3 justify-center md:justify-start">
                    <span className="px-4 py-1.5 bg-[#EE8130] text-white rounded-full font-bold text-sm flex items-center gap-2">
                        FIRE
                    </span>
                    <span className="px-4 py-1.5 bg-[#A98FF3] text-white rounded-full font-bold text-sm flex items-center gap-2">
                         FLYING
                    </span>
                </div>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-lg">
                    Spits fire that is hot enough to melt boulders. Known to cause forest fires unintentionally.
                </p>
                <div className="grid grid-cols-2 gap-4 pt-4">
                    <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-primary/5 shadow-sm">
                        <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">Height</p>
                        <p className="text-xl font-bold">1.7 m</p>
                    </div>
                    <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-primary/5 shadow-sm">
                        <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">Weight</p>
                        <p className="text-xl font-bold">90.5 kg</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Hero