

import AddCircleIcon from '@mui/icons-material/AddCircle'
import BarChartIcon from '@mui/icons-material/BarChart'

export default function Create() {
    return (

        <main className="flex flex-1 justify-center py-10 px-4 md:px-0">
            <div className="layout-content-container flex flex-col max-w-[800px] flex-1 bg-white dark:bg-slate-900/50 rounded-xl shadow-sm border border-primary/5 p-6 md:p-10">
                <div className="mb-8">
                    <h1 className="text-slate-900 dark:text-slate-100 text-4xl font-black leading-tight tracking-tight">New Pokémon</h1>
                    <p className="text-primary/70 dark:text-primary/50 text-base font-normal mt-2">Register a new discovery into the National Pokédex database.</p>
                </div>
                <form className="flex flex-col gap-8">
                   {/* <!-- Basic Info Section --> */}
                    <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="md:col-span-2">
                            <label className="flex flex-col w-full">
                                <span className="text-slate-900 dark:text-slate-100 text-sm font-bold pb-2 uppercase tracking-wider">Pokémon Name</span>
                                <input className="form-input flex w-full rounded-lg text-slate-900 dark:text-white border border-primary/20 bg-background-light dark:bg-slate-800 focus:border-primary focus:ring-1 focus:ring-primary h-14 px-4 text-base" placeholder="e.g. Lucario" type="text" />
                            </label>
                        </div>
                        <div>
                            <label className="flex flex-col w-full">
                                <span className="text-slate-900 dark:text-slate-100 text-sm font-bold pb-2 uppercase tracking-wider">Height (m)</span>
                                <input className="form-input flex w-full rounded-lg text-slate-900 dark:text-white border border-primary/20 bg-background-light dark:bg-slate-800 focus:border-primary focus:ring-1 focus:ring-primary h-14 px-4 text-base" placeholder="1.2" step="0.1" type="number" />
                            </label>
                        </div>
                        <div>
                            <label className="flex flex-col w-full">
                                <span className="text-slate-900 dark:text-slate-100 text-sm font-bold pb-2 uppercase tracking-wider">Weight (kg)</span>
                                <input className="form-input flex w-full rounded-lg text-slate-900 dark:text-white border border-primary/20 bg-background-light dark:bg-slate-800 focus:border-primary focus:ring-1 focus:ring-primary h-14 px-4 text-base" placeholder="54.0" step="0.1" type="number" />
                            </label>
                        </div>
                    </section>
                    {/* <!-- Types Selection --> */}
                    <section>
                        <span className="text-slate-900 dark:text-slate-100 text-sm font-bold pb-3 block uppercase tracking-wider">Types (Select up to 2)</span>
                        <div className="flex gap-2 flex-wrap">
                            <button className="px-4 py-2 rounded-lg bg-primary text-white text-sm font-bold" type="button">Fire</button>
                            <button className="px-4 py-2 rounded-lg bg-primary/10 text-primary text-sm font-bold hover:bg-primary/20" type="button">Water</button>
                            <button className="px-4 py-2 rounded-lg bg-primary/10 text-primary text-sm font-bold hover:bg-primary/20" type="button">Grass</button>
                            <button className="px-4 py-2 rounded-lg bg-primary/10 text-primary text-sm font-bold hover:bg-primary/20" type="button">Electric</button>
                            <button className="px-4 py-2 rounded-lg bg-primary/10 text-primary text-sm font-bold hover:bg-primary/20" type="button">Psychic</button>
                            <button className="px-4 py-2 rounded-lg bg-primary/10 text-primary text-sm font-bold hover:bg-primary/20" type="button">Fighting</button>
                            <button className="px-4 py-2 rounded-lg bg-primary/10 text-primary text-sm font-bold hover:bg-primary/20" type="button">Steel</button>
                            <button className="px-4 py-2 rounded-lg bg-primary/10 text-primary text-sm font-bold hover:bg-primary/20" type="button">Dragon</button>
                            <button className="px-4 py-2 rounded-lg bg-primary/10 text-primary text-sm font-bold hover:bg-primary/20" type="button">Fairy</button>
                            <button className="px-4 py-2 rounded-lg bg-primary/10 text-primary text-sm font-bold hover:bg-primary/20" type="button">Dark</button>
                        </div>
                    </section>
                    {/* <!-- Base Stats --> */}
                    <section className="bg-primary/5 dark:bg-primary/10 p-6 rounded-xl">
                        <h3 className="text-slate-900 dark:text-slate-100 text-lg font-bold mb-4 flex items-center gap-2">
                            <BarChartIcon className="text-primary" fontSize="small" />
                            Base Stats
                        </h3>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            <div>
                                <label className="text-xs font-bold text-primary/70 uppercase">HP</label>
                                <input className="w-full rounded-lg border-primary/20 bg-white dark:bg-slate-800 text-center h-12" placeholder="100" type="number" />
                            </div>
                            <div>
                                <label className="text-xs font-bold text-primary/70 uppercase">Attack</label>
                                <input className="w-full rounded-lg border-primary/20 bg-white dark:bg-slate-800 text-center h-12" placeholder="100" type="number" />
                            </div>
                            <div>
                                <label className="text-xs font-bold text-primary/70 uppercase">Defense</label>
                                <input className="w-full rounded-lg border-primary/20 bg-white dark:bg-slate-800 text-center h-12" placeholder="100" type="number" />
                            </div>
                            <div>
                                <label className="text-xs font-bold text-primary/70 uppercase">Sp. Atk</label>
                                <input className="w-full rounded-lg border-primary/20 bg-white dark:bg-slate-800 text-center h-12" placeholder="100" type="number" />
                            </div>
                            <div>
                                <label className="text-xs font-bold text-primary/70 uppercase">Sp. Def</label>
                                <input className="w-full rounded-lg border-primary/20 bg-white dark:bg-slate-800 text-center h-12" placeholder="100" type="number" />
                            </div>
                            <div>
                                <label className="text-xs font-bold text-primary/70 uppercase">Speed</label>
                                <input className="w-full rounded-lg border-primary/20 bg-white dark:bg-slate-800 text-center h-12" placeholder="100" type="number" />
                            </div>
                        </div>
                    </section>
                    {/* <!-- Evolution & Generation --> */}
                    <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="flex flex-col w-full">
                                <span className="text-slate-900 dark:text-slate-100 text-sm font-bold pb-2 uppercase tracking-wider">Evolution Stage</span>
                                <select className="form-select w-full rounded-lg text-slate-900 dark:text-white border border-primary/20 bg-background-light dark:bg-slate-800 focus:border-primary focus:ring-1 focus:ring-primary h-14 px-4 text-base">
                                    <option>Basic Pokémon</option>
                                    <option>Stage 1</option>
                                    <option>Stage 2</option>
                                </select>
                            </label>
                        </div>
                        <div>
                            <label className="flex flex-col w-full">
                                <span className="text-slate-900 dark:text-slate-100 text-sm font-bold pb-2 uppercase tracking-wider">Generation</span>
                                <select className="form-select w-full rounded-lg text-slate-900 dark:text-white border border-primary/20 bg-background-light dark:bg-slate-800 focus:border-primary focus:ring-1 focus:ring-primary h-14 px-4 text-base">
                                    <option>Gen I (Kanto)</option>
                                    <option>Gen II (Johto)</option>
                                    <option>Gen III (Hoenn)</option>
                                    <option>Gen IV (Sinnoh)</option>
                                    <option>Gen V (Unova)</option>
                                    <option>Gen VI (Kalos)</option>
                                    <option>Gen VII (Alola)</option>
                                    <option>Gen VIII (Galar)</option>
                                    <option>Gen IX (Paldea)</option>
                                </select>
                            </label>
                        </div>
                    </section>
                    {/* <!-- Submit Button --> */}
                    <div className="flex flex-col pt-4">
                        <button className="w-full bg-primary hover:bg-primary/90 text-white text-lg font-bold h-16 rounded-xl shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-3" type="submit">
                            <AddCircleIcon className="text-lg" />
                            Create Pokémon
                        </button>
                        <p className="text-center text-primary/60 text-xs mt-4">By clicking "Create", this Pokémon will be added to the public registry.</p>
                    </div>
                </form>
            </div>
        </main>
    );
}