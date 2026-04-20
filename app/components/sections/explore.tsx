'use client'
import { motion } from 'motion/react';
import MainButton from "../buttons/mainButton"
import { useState, useEffect } from 'react'

const border_type = (type: "out" | "in") => {
    if(type === "in") {
        return "border-3 border-b-[var(--slate-500)] border-r-[var(--slate-500)] border-t-[var(--slate-900)] border-l-[var(--slate-900)]"
    } else if (type === "out") {
        return "border-3 border-b-[var(--slate-900)] border-r-[var(--slate-900)] border-t-[var(--slate-500)] border-l-[var(--slate-500)]"
    }
};

export default function Explore() {

    const potions :string[] = ["/potions-1.png", "/potions-2.png", "/potions-3.png", "/potions-4.png", "/potions-5.png"];
    const degrees :string[] = ["-rotate-16", "-rotate-6", "", "rotate-6", "rotate-16"];
    const margin_top :string[] = ["mt-14", "mt-4", "mt-0", "mt-4", "mt-14"];

    const images :string[] = ["/screenshot-1.jpg", "/screenshot-2.jpg", "/screenshot-3.jpg", "/screenshot-4.jpg", "/screenshot-5.jpg", "/screenshot-6.jpg", "/screenshot-7.jpg", "/screenshot-8.jpg", "/screenshot-9.jpg"]
    const [image, setImage] = useState<number>(0);
    const [direction, setDirection] = useState<1 | -1>(1);
    const handleNextImg = () => {
        setImage(image === 0 ? 8 : image - 1);
        setDirection(1);
    };
    const handlePrevImg = () => {
        setImage(image === 8 ? 0 : image + 1);
        setDirection(-1);
    };
    const [ rotation, setRotation ] = useState<boolean>(true);
    useEffect(() => {
        const change = setInterval(() => setRotation(set => !set), 2000);
        return () => clearInterval(change);
    }, [rotation]);

    return (
        <div className="min-h-screen w-screen py-20 gap-5 flex flex-col justify-start items-center bg-[var(--slate-600)]">
            <div className='flex flex-col gap-6 justify-start items-center pb-5'>
                <div className='flex gap-3 items-center justify-center'>
                    {potions.map((item, i) => (
                        <motion.img
                        variants={{
                            right:{
                                rotate: 20,
                            },
                            left:{
                                rotate: -20,
                            }
                        }}
                        animate={rotation ? "right" : "left"}
                        transition={{duration: 2, ease: [.5,0,0,1]}}
                        src={item}
                        key={i}
                        className={`h-16 ${degrees[i]} ${margin_top[i]}`}/>
                    ))}
                </div>
                <div className="flex flex-col gap-2 justify-start items-center">
                    <h4 className='w-[60vw] lg:w-[40vw]'><span className='text-[var(--yellow-100)]'>EXPLORE THE DUNGEON</span> AND ITS UNWELCOMING INHABITANTS</h4>
                    <p className="normal-text w-[60vw] lg:w-[40vw]">Improve the quality of your dice, combine them and acquire powerful relics to defeat the monsters that dwell in the dungeon!</p>
                </div>
            </div>
            <div className="flex items-center justify-center gap-6 h-fit w-screen">
                <div
                onClick={handlePrevImg}
                className='hidden md:flex h-14 w-14 items-center justify-center'>
                    <MainButton color='yellow' img="/caret-left.svg"/>
                </div>
                <div className='w-[80vw] md:w-[60vw] min-h-[40vh] sm:min-h-[50vh] lg:min-h-[60vh] xl:min-h-[70vh] flex items-center justify-center overflow-hidden'>
                    <motion.img
                    src={images[image]}
                    className={`h-full w-full object-cover ${border_type("in")}`}
                    initial={{x: direction > 0 ? 120 : -120, opacity: 0}}
                    animate={{x: 0, opacity: 1}}
                    exit={{x: direction > 0 ? -120 : 120, opacity: 0}}
                    custom={direction}
                    key={images[image]}
                    transition={{duration: 0.25, ease: [.15,.18,.13,1]}}
                    />
                </div>
                <div
                onClick={handleNextImg}
                className='hidden md:flex h-14 w-14 items-center justify-center'>
                    <MainButton color='yellow' img="/caret-right.svg"/>
                </div>
            </div>
            <div className='md:hidden flex gap-3 items-center justify-center'>
                    <div
                    onClick={handlePrevImg}
                    className='flex h-14 w-14 items-center justify-center'>
                        <MainButton color='yellow' img="/caret-left.svg"/>
                    </div>
                    <div
                    onClick={handleNextImg}
                    className='flex h-14 w-14 items-center justify-center'>
                        <MainButton color='yellow' img="/caret-right.svg"/>
                </div>
            </div>
        </div>
    )
}