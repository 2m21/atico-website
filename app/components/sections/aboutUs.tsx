'use client'
import Badge from "../badges/badge"
import MainButton from "../buttons/mainButton"
import { motion } from 'motion/react';
import { useState, useEffect } from 'react'

export default function AboutUs() {

    const [ move, setMove ] = useState<boolean>(true);
    useEffect(() => {
        const change = setInterval(() => setMove(set => !set), 1200);
        return () => clearInterval(change);
    }, [move]);

    return(
        <div className="h-[120vh] flex flex-col items-center justify-between bg-[#677a40]">
            <div className="flex flex-col items-center justify-center pt-[20vh] px-[10%] md:px-[30%] gap-12">
                <div className="flex flex-col items-center justify-center gap-4">
                    <motion.div
                    className="flex items-center justify-center w-fit h-fit"
                    variants={{
                        up:{
                            y: -8,
                        },
                        down:{
                            y: 0,
                        }
                    }}
                    animate={move ? "up" : "down"}
                    transition={{duration: 1.2, ease: [.5,0,0,1]}}
                    >
                        <Badge color="slate" text="ABOUT THE STUDIO"/>
                    </motion.div>
                    <h3>Hi! We are <span className="text-[var(--yellow-100)]">Gabriel & Álvaro</span>, founders of Atico, a videogame studio based in Madrid, Spain.</h3>
                    <p className="normal-text">We have been doing games since we were little, but our studio was founded in 2023. Since then, we have worked in our last game, <span className="text-[var(--yellow-100)]">Die in the Dungeon.</span></p>
                </div>
                <div className="flex flex-col gap-2 items-center justify-center">
                    <MainButton text="Die in the Dungeon" color='yellow' img="/main-char-face.png" link="www.google.com"/>
                    <Badge color="green" text="OUR LATEST GAME!"/>
                </div>
            </div>
        </div>
    )
}