'use client';
import CameraAltIcon from '@mui/icons-material/CameraAlt'

const Footer = () => {
    return (
        <footer className="bg-white dark:bg-background-dark border-t border-slate-200 dark:border-slate-800 py-10 mt-20">
            <div className="max-w-7xl mx-auto px-4 text-center">
                <div className="text-secundary flex items-center justify-center gap-2 mb-4 bg">
                    <CameraAltIcon className="text-3xl font-bold" />
                    <span className="text-xl font-bold">PokéStitch</span>
                </div>
                <p className="text-slate-500 text-sm">© 2024 PokéStitch. All rights reserved. Gotta Stitch 'Em All!</p>
            </div>
        </footer>
    )
}

export default Footer