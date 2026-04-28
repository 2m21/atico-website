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
        <div className="w-screen pt-[10vh] pb-[4vh] sm:pb-[10vh] px-[5vw] sm:px-[14vw] md:px-[18vw] lg:px-[22vw] bg-[var(--slate-200)]">
            <div className='flex flex-col gap-4 mb-5 items-center justify-center'>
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
                    className='mb-3'>
                        <Badge color="yellow" text="NEW!" img="/diamond.png"/> 
                    </motion.div>
                    <h3 className='text-center text-h4'>DIE IN THE DUNGEON: <span className="text-[var(--slate-300)]">THE BOARD GAME</span> LAUNCHES ON MAY 19!</h3>
                    <p className="normal-text text-center text-[18px] 2xl:text-[22px]">A cooperative dungeon crawler of endless dice builds and spatial combat.</p>
                </div>
            <div className="flex flex-col gap-5 items-center justify-center">
                <div className={`${border_type("in")}`}>
                    <img src="https://sb1vyq0qdx.ufs.sh/f/r6ImCN0Io8R9KDAE2doCW9JguT0x35vFeZtPUD8yMqz67cBn" className="w-auto object-contain" alt="die_in_the_dungeon_board_game"/>
                </div>
                <div className='flex flex-col gap-2 items-center justify-center'>
                    <MainButton color='yellow' text="Follow on Kickstarter" type="fit" link="https://www.kickstarter.com/projects/roomizgames/die-in-the-dungeon-the-board-game"/>
                    <p className='flex px-3 py-1 text-center w-fit bg-[var(--slate-300)] rounded-md mt-2'>Launching May 19 2026</p>
                </div>
            </div>
        </div>
    )
}