import React from 'react'
import AccountTreeIcon from '@mui/icons-material/AccountTree'
import DoubleArrowIcon from '@mui/icons-material/DoubleArrow'
import { EvolutionChain } from '@/app/types/Pokemon';

interface EvolutionProps {
    evolutionChain: EvolutionChain | undefined;
}

const Evolution = ({ evolutionChain }: EvolutionProps) => {
    return (
        <section>
            <div className="flex items-center gap-2 mb-6">
                <AccountTreeIcon className="text-primary" />
                <h3 className="text-2xl font-bold">Evolution</h3>
            </div>
            <div className="bg-white dark:bg-slate-800 p-10 md:p-16 rounded-3xl border border-primary/5 shadow-sm flex flex-col md:flex-row gap-8 items-center justify-center">
                <div className="flex flex-col items-center gap-4 group cursor-pointer">
                    <div className="size-32 bg-primary/5 rounded-full p-4 group-hover:bg-primary/10 transition-colors">
                        <img alt="Charmander" className="w-full h-full object-contain" data-alt="Sprite of Charmander" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQAsGfmSGKZA5jTXGh73me4BDo3llkYcnYbAc2LVhpqYBmC1RoLeiz3QZI9jYchda7nJSNTE4bD8EuIGtJ3xd-UtLIeseqL0RBcVFPAWMvZohzhd14bMFzDaF4UWNO1uuw9ZDrm9d685E8iyivJLDnMelnieo3SG7NN68S-UUWpyBPKST9b4wmQij9o8eH5BYhmLFjZcPfGtWmLEcMBye5TICWubNssG9b1llesmURzOAPhQNOekV6utKWymDlR_wePJ1hMbQ5TQQ" />
                    </div>
                    <span className="text-sm font-bold uppercase tracking-widest">Charmander</span>
                </div>
                <DoubleArrowIcon className="text-slate-300 text-3xl rotate-90 md:rotate-0" />
                <div className="flex flex-col items-center gap-4 group cursor-pointer">
                    <div className="size-32 bg-primary/5 rounded-full p-4 group-hover:bg-primary/10 transition-colors">
                        <img alt="Charmeleon" className="w-full h-full object-contain" data-alt="Sprite of Charmeleon" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDYEy_-RyQk5HkeszIb8-cGGSq95IY2i4pRGCTaBFsmxNDq71jd9ffpTwf-0HOfTMwYBV_ExLfmVLq-GKd2xHuLYGSR67aun7JA62m2ywP29fcKjYbJr1X2KSIZbKtC1G_Hnz9JYHaxDVH38VJPi3WtUG-msWSQ93LwNfNGHkBbN8kTm8BXAvIDAYPckpblzUhJ0SuMpeaQqRHFY5h83zCGwedgAASLt73N8cAoXIn5EqNAgf021MzKpUhHv9K-LK3VRsUlD0lxNnw" />
                    </div>
                    <span className="text-sm font-bold uppercase tracking-widest">Charmeleon</span>
                </div>
                <DoubleArrowIcon className="text-slate-300 text-3xl rotate-90 md:rotate-0" />
                <div className="flex flex-col items-center gap-4 group cursor-pointer">
                    <div className="size-40 bg-primary/20 rounded-full p-4 ring-4 ring-primary ring-offset-4 dark:ring-offset-slate-800">
                        <img alt="Charizard" className="w-full h-full object-contain" data-alt="Sprite of Charizard" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC0p4y4wJow1sidd-UB_5lOmSvbjbfDw3fmh3P8uQrlPQLe8IqflOKZTON3Lu8-cEKUwRvJOXQzHzeOBhidp--3ZKnlDvfrr71Oq-gx2LxgBcIiTukRK1HEyN_dBQO-MCNn_xgG1dDmbCHu5cANPIKrNVT67IaNl2LRK2T0NcQFPSoTuNxBE-1NzVGppmkuepv6VuFaaxX3fMUHZaUN9PEezS556ltjBX9r8j5bPEmCayCvYd97T2T5fux2L2Fsy9fNGaJfPVXDMCA" />
                    </div>
                    <span className="text-sm font-bold uppercase tracking-widest text-primary">Charizard</span>
                </div>
            </div>
        </section>
    )
}

export default Evolution