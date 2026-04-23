'use client'
import { useState, useEffect } from 'react'
import { motion } from 'motion/react'
import Badge from "../badges/badge";
import MainButton from "../buttons/mainButton";

const border_type = (type: "out" | "in") => {
    if(type === "in") {
        return "border-3 border-b-white border-r-white border-t-[var(--slate-400)] border-l-[var(--slate-400)]"
    } else if (type === "out") {
        return "border-3 border-b-[var(--slate-400)] border-r-[var(--slate-400)] border-t-white border-l-white"
    }
};

export default function BoardGame() {
    const [move, setMove] = useState<boolean>(false);
    useEffect(() => {
        const change = setInterval(() => setMove(set => !set), 500);
        return () => clearInterval(change);
    }, [move]);
    
    return (
        <div className="w-screen pt-[20vh] pb-[5vh] sm:pb-[20vh] px-[5vw] sm:px-[10vw] md:px-[12vw] lg:px-[15vw] bg-[var(--slate-200)]">
            <div className="grid grid-rows-2 lg:grid-rows-1 grid-cols-1 lg:grid-cols-2 gap-5">
                <div className={`relative w-full h-full ${border_type("in")}`}>
                    <img src="https://sb1vyq0qdx.ufs.sh/f/r6ImCN0Io8R9KDAE2doCW9JguT0x35vFeZtPUD8yMqz67cBn" className="absolute w-full h-full top-0 left-0 object-cover"/>
                </div>
                <div className={`p-5 w-full bg-[var(--slate-50)] h-full flex flex-col gap-4 justify-center items-start ${border_type("out")}`}>
                    <motion.div
                    variants={{
                        default:{
                            y: 0,
                        },
                        move:{
                            y: 5,
                        }
                    }}
                    animate={move ? "default" : "move"}
                    transition={{duration: 0}}
                    >
                        <Badge color="yellow" text="NEW!" img="/diamond.png"/> 
                    </motion.div>
                    <h4>DIE IN THE DUNGEON: <span className="text-[var(--slate-300)]">THE BOARD GAME</span> LAUNCHES SOON!</h4>
                    <p className="normal-text">A cooperative dungeon crawler of endless dice builds and spatial combat.</p>
                    <div className="w-full">
                        <MainButton color='yellow' text="Watch on Kickstarter" type="fill" link="https://www.kickstarter.com/projects/roomizgames/die-in-the-dungeon-the-board-game"/>
                    </div>
                </div>
            </div>
        </div>
    )
}