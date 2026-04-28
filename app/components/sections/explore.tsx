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

    const images :string[] = ["https://sb1vyq0qdx.ufs.sh/f/r6ImCN0Io8R97rrIIQ1EfFrTKb96leHXvuULdPYhQs23VD1m", "https://sb1vyq0qdx.ufs.sh/f/r6ImCN0Io8R98vjaANt60FRdD6hNXS5srcZqmJwlgUVECATe", "https://sb1vyq0qdx.ufs.sh/f/r6ImCN0Io8R9SC7qDgE4UjsaObyZAKxBNHRw6WFrvnXMdcS3", "https://sb1vyq0qdx.ufs.sh/f/r6ImCN0Io8R9MZRTdaosxgPhki7WlvM4En3V1GI6puDj2Jre", "https://sb1vyq0qdx.ufs.sh/f/r6ImCN0Io8R9t6vK4dEznIFQ0KzCUbhDvcTyNrqWVuYfxl4L", "https://sb1vyq0qdx.ufs.sh/f/r6ImCN0Io8R9dRIZOpKnaWh4r0Tcg1vXjkxHUGtf3sOSCml6", "https://sb1vyq0qdx.ufs.sh/f/r6ImCN0Io8R9ChEWnnP7L0tNGVP2yeHfaEuWYAsvnBmcFSKJ", "https://sb1vyq0qdx.ufs.sh/f/r6ImCN0Io8R9d2zEyKnaWh4r0Tcg1vXjkxHUGtf3sOSCml6I", "https://sb1vyq0qdx.ufs.sh/f/r6ImCN0Io8R9rP7GOq0Io8R9NlU5eDsSyTOgx1LpWriKb7kY"]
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
    const [move, setMove] = useState<boolean>(false);
    useEffect(() => {
    const change = setInterval(() => setMove(set => !set), 500);
        return () => clearInterval(change);
    }, [move]);
    useEffect(() => {
        images.forEach((src) => {
            const img = new Image();
            img.src = src;
        });
    }, []);

    return (
        <div className="w-screen pb-20 flex flex-col justify-start items-center bg-[var(--slate-600)]">
            <div className="h-15 w-screen mb-5">
                <img src="transition-7.svg" className="object-cover h-full w-full" alt="transition_image_7"/>
            </div>
            <div className='flex flex-col gap-8 justify-start items-center pb-10'>
                <div className='flex gap-3 items-center justify-center'>
                    {potions.map((item, i) => (
                        <motion.img
                        variants={{
                            default:{
                                y: 0,
                            },
                            move:{
                                y: 8,
                            }
                        }}
                        animate={move ? "default" : "move"}
                        transition={{duration: 0}}
                        src={item}
                        key={i}
                        className={`h-16 md:h-18 xl:h-22 ${degrees[i]} ${margin_top[i]}`}
                        alt="die_in_the_dungeon_potion"/>
                    ))}
                </div>
                <div className="flex flex-col gap-4 justify-start items-center w-[90vw] md:w-[75vw] xl:w-[60vw] 2xl:w-[50vw]">
                    <h2 className='text-center text-h4'><span className='text-[var(--yellow-100)]'>EXPLORE THE DUNGEON</span> AND ITS UNWELCOMING INHABITANTS</h2>
                    <p className="normal-text text-center text-[18px] 2xl:text-[22px]">Improve the quality of your dice, combine them and acquire powerful relics to defeat the monsters that dwell in the dungeon!</p>
                </div>
            </div>
            <div className="flex items-center justify-center w-screen pb-5">
                <div className='hidden md:flex items-center justify-end w-0 md:w-[9vw] lg:w-[12vw] xl:w-[17vw] h-[40vh] sm:h-[45vh] md:h-[50vh] lg:h-[63vh] xl:h-[75vh]'>
                    <div onClick={handlePrevImg}>
                        <MainButton color='yellow' left_img="/arrow-left.svg"/>
                    </div>
                </div>
                <div className='relative flex-1 px-6 flex items-center justify-center overflow-hidden'>
                    <motion.img
                    src={images[image]}
                    className={`h-full w-auto object-cover ${border_type("in")}`}
                    initial={{x: direction > 0 ? 120 : -120, opacity: 0}}
                    animate={{x: 0, opacity: 1}}
                    exit={{x: direction > 0 ? -120 : 120, opacity: 0}}
                    custom={direction}
                    key={images[image]}
                    transition={{duration: 0.25, ease: [.15,.18,.13,1]}}
                    alt="die_in_the_dungeon_screenshot"
                    />
                </div>
                <div className='hidden md:flex items-center justify-start w-0 md:w-[9vw] lg:w-[12vw] xl:w-[17vw] h-[40vh] sm:h-[45vh] md:h-[50vh] lg:h-[63vh] xl:h-[75vh]'>
                    <div onClick={handleNextImg}>
                        <MainButton color='yellow' left_img="/arrow-right.svg"/>
                    </div>
                </div>
            </div>
            <div className='md:hidden flex gap-3 items-center justify-center'>
                    <div
                    onClick={handlePrevImg}
                    className='flex h-14 w-14 items-center justify-center'>
                        <MainButton color='yellow' left_img="/arrow-left.svg"/>
                    </div>
                    <div
                    onClick={handleNextImg}
                    className='flex h-14 w-14 items-center justify-center'>
                        <MainButton color='yellow' left_img="/arrow-right.svg"/>
                </div>
            </div>
        </div>
    )
}