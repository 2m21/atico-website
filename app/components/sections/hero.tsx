'use client'

import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import MovingIcon from '../extra/movingIcon';

export default function Hero() {
    
    const container = useRef(null);
    const { scrollYProgress } = useScroll({
        target: container,
        offset: ['start end', 'end start']
    });

    const x1 = useTransform(scrollYProgress, [0, 1], [350, 50]);
    const x2 = useTransform(scrollYProgress, [0, 1], [50, 250]);
    const opacity = useTransform(scrollYProgress, [0.45, 0.65], [1, 0]);
    
    return(
        <div className="relative w-screen h-[90vh] sm:h-[115vh] flex flex-col items-center justify-center px-[10vw] py-[10vh] gap-3">
            <div className="flex flex-col items-center justify-center z-10 relative -top-15">
                <h1 className='text-h1'>ATICO</h1>
                <p className='normal-text text-center text-[18px] 2xl:text-[22px]'>VIDEO-GAME STUDIO BASED IN MADRID, SPAIN</p>
            </div>
            <div ref={container} className="h-full w-screen absolute top-0 left-0 overflow-hidden">
                <motion.img
                className="absolute object-cover bottom-0 left-0 z-3 w-screen"
                src="/hero-background-layer-1.png"
                alt="hero_background_layer_1"/>
                <motion.img
                style={{ x: x1, scale: 1.4 }}
                className="absolute w-full object-cover bottom-[10%] md:bottom-[7%] z-2 left-[-30%] md:left-[-10%]"
                src="/hero-background-layer-2.gif"
                alt="hero_background_layer_2"/>
                <motion.img
                style={{ x: x2, scale: 1.4 }}
                className="absolute object-cover bottom-20 sm:bottom-[-20%] md:bottom-[-5%] lg:bottom-[-20%] z-1 left-[-40%] sm:left-[-30%] md:left-[-10%]"
                src="/hero-background-layer-3.gif"
                alt="hero_background_layer_3"/>
                <motion.img
                className="top-0 z-0 absolute left-0 h-full w-full object-cover"
                src="/hero-background-layer-4.gif"
                alt="hero_background_layer_4"/>
            </div>
            <motion.div
            style={{ opacity: opacity }}
            className='absolute w-screen flex gap-8 items-center justify-center -bottom-10 sm:bottom-[15vh] left-0 z-990 py-5'>
                {Array(3).fill(null).map((_, i : number) => (
                    <div key={i}>
                        <MovingIcon size={5} icon="big_chevron_down" axis="y"/>
                    </div>
                ))}
            </motion.div>
        </div>
    )
}