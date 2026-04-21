'use client'

import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'

export default function Hero() {
    
    const container = useRef(null);
    const { scrollYProgress } = useScroll({
        target: container,
        offset: ['start end', 'end start']
    });

    const x1 = useTransform(scrollYProgress, [0, 1], [350, 50]);
    const x2 = useTransform(scrollYProgress, [0, 1], [50, 250]);
    
    return(
        <div className="relative w-screen h-[90vh] sm:h-[115vh] flex flex-col items-center justify-center px-[10vw] py-[10vh] gap-3">
            <div className="flex flex-col items-center justify-center z-10 relative -top-15">
                <motion.h1 drag dragMomentum={false} whileDrag={{scale: 1.2}} transition={{duration: 0.16, ease: [.15,.18,.13,1]}}>Atico</motion.h1>
                <motion.p drag dragMomentum={false} whileDrag={{scale: 1.2}} transition={{duration: 0.16, ease: [.15,.18,.13,1]}} className='normal-text'>VIDEO-GAME STUDIO BASED IN MADRID, SPAIN</motion.p>
            </div>
            <div ref={container} className="h-full w-screen absolute top-0 left-0 overflow-hidden">
                <motion.img className="absolute object-cover bottom-0 left-0 z-3" src="/hero-background-layer-1.png"/>
                <motion.img style={{ x: x1, scale: 1.4 }} className="absolute w-full object-cover bottom-[10%] md:bottom-[7%] z-2 left-[-30%] md:left-[-10%]" src="/hero-background-layer-2.gif"/>
                <motion.img style={{ x: x2, scale: 1.4 }} className="absolute object-cover bottom-20 sm:bottom-[-20%] md:bottom-[-5%] lg:bottom-[-20%] z-1 left-[-40%] sm:left-[-30%] md:left-[-10%]" src="/hero-background-layer-3.gif"/>
                <motion.img className="top-0 z-0 absolute left-0 h-full w-full object-cover" src="/hero-background-layer-4.gif"/>
            </div>
        </div>
        
    )
}