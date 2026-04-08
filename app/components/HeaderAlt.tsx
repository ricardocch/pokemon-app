import React from 'react'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import CameraAltIcon from '@mui/icons-material/CameraAlt'
import AddIcon from '@mui/icons-material/Add'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

const HeaderAlt = () => {
    const router = useRouter()

    return (
        <header className="sticky top-0 z-50 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-primary/10 px-4 md:px-10 py-3 flex items-center justify-between">
            <div className="flex items-center gap-4">
                <button onClick={() => router.back()} className="p-2 hover:bg-primary/10 rounded-full transition-colors">
                    <ArrowBackIcon className="text-slate-900 dark:text-slate-100" fontSize="small" />
                </button>
                <Link href="/" className="flex items-center gap-2">
                    <div className="flex items-center gap-2">
                        <div className="size-8 bg-primary rounded-full flex items-center justify-center text-white">
                            <CameraAltIcon fontSize="small" />
                        </div>
                        <h2 className="text-xl font-bold tracking-tight">Pokédex</h2>
                    </div>
                </Link>
            </div>
            <div className="flex gap-2">
                <Link href="/create">
                    <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-bold text-sm">
                        <AddIcon className="text-lg" />
                        <span>Create Pokemon</span>
                    </button>
                </Link>
            </div>
        </header>
    )
}

export default HeaderAlt