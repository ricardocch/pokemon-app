'use client';
import SearchIcon from '@mui/icons-material/Search'
import AddCircleIcon from '@mui/icons-material/AddCircle'
import CameraAltIcon from '@mui/icons-material/CameraAlt'
import Link from 'next/link';

const Header = () => {
    return (
        <header className="bg-primary sticky top-0 z-50 shadow-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <div className="flex items-center gap-3">
                        <div className="bg-accent p-2 rounded-lg flex items-center justify-center text-primary">
                            <CameraAltIcon className="text-3xl font-bold" />
                        </div>
                        <h1 className="text-white text-2xl font-bold tracking-tight">PokéStitch</h1>
                    </div>
                    {/* Desktop Search */}
                    <div className="hidden md:flex flex-1 max-w-md mx-8">
                        <div className="relative w-full">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <SearchIcon className="text-primary/60" />
                            </div>
                            <input className="block w-full pl-10 pr-3 py-2 border border-transparent rounded-lg leading-5 bg-white text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent sm:text-sm" placeholder="Search Pokémon by name..." type="text" />
                        </div>
                    </div>
                    {/* Create Button */}
                    <div>
                        <Link href="/create">
                            <button className="bg-accent hover:bg-yellow-400 text-primary font-bold py-2 px-6 rounded-lg transition-colors flex items-center gap-2">
                                <AddCircleIcon className="text-lg" />
                                <span className="hidden sm:inline">Create Pokémon</span>
                            </button>
                        </Link>
                    </div>
                </div>
                {/* Mobile Search Bar (only visible on mobile) */}
                <div className="md:hidden pb-4">
                    <div className="relative w-full">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <SearchIcon className="text-primary/60" />
                        </div>
                        <input className="block w-full pl-10 pr-3 py-2 border border-transparent rounded-lg leading-5 bg-white text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent sm:text-sm" placeholder="Search Pokémon..." type="text" />
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Header