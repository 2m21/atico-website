'use client'
import { motion } from 'motion/react';
import { useState, useEffect } from 'react'
import MainButton from "../buttons/mainButton"
import Badge from '../badges/badge';
import MovingIcon from '../extra/movingIcon';

const border_type = (type: "out" | "in") => {
    if(type === "in") {
        return "border-3 border-b-[var(--slate-500)] border-r-[var(--slate-500)] border-t-[var(--slate-900)] border-l-[var(--slate-900)]"
    } else if (type === "out") {
        return "border-3 border-b-[var(--slate-900)] border-r-[var(--slate-900)] border-t-[var(--slate-500)] border-l-[var(--slate-500)]"
    }
};

export default function CharSelection() {

    const [char, setChar] = useState<number>(0);
    const chars = [
        {
            name: "Cinder",
            gif: "/cinder_gif.gif",
            hp: "20HP",
            dice: ["/dice-attack-4.png", "/dice-attack-5-cinder.png", "/dice-defense-4.png", "/dice-heal-3.png", "/dice-improve-4.png", "/dice-improve-4.png", "/dice-improve-4.png"],
            dice_description: ["Attack D6", "Splash Attack D8", "Block D6", "Heal D4", "Boost D6", "Boost D6", "Boost D6",],
            sound: "/sfx_player_cinder_chirp.wav",
        },
        {
            name: "Lisver",
            gif: "/lisver_gif.gif",
            hp: "18HP",
            dice: ["/dice-attack-4-poison.png", "/dice-attack-3.png", "/dice-attack-4.png", "/dice-defense-4.png", "/dice-heal-4.png", "/dice-improve-4.png", "/dice-improve-4.png"],
            dice_description: ["Toxic Attack D6", "Attack D4", "Attack D6", "Block D6", "Heal D6", "Boost D6", "Boost D6",],
            sound: "/sfx_player_lisver_chirp.wav",
        },
        {
            name: "Mango",
            gif: "/mango_gif.gif",
            hp: "26HP",
            dice: ["/dice-attack-5-heavy.png", "/dice-attack-4.png", "/dice-defense-5-heavy.png", "/dice-defense-3.png", "/dice-improve-4.png", "/dice-improve-4.png", "/dice-improve-4.png"],
            dice_description: ["Heavy Attack D8", "Attack D6", "Block D8", "Block D4", "Boost D6", "Boost D6", "Boost D6",],
            sound: "/sfx_player_mango_chirp.wav",
        },
        {
            name: "Nera",
            gif: "/nera_gif.gif",
            hp: "13HP",
            dice: ["/dice-attack-4.png", "/dice-defense-5-grow.png", "/dice-defense-4.png", "/dice-heal-4.png", "/dice-improve-4.png", "/dice-improve-4.png", "/dice-improve-4.png"],
            dice_description: ["Attack D6", "Grow Block D8", "Block D6", "Heal D6", "Boost D6", "Boost D6", "Boost D6",],
            sound: "/sfx_player_nera_chirp.wav",
        }
    ];
    const chars_gif = [chars[0].gif, chars[1].gif, chars[2].gif, chars[3].gif];
    const [direction, setDirection] = useState<1 | -1>(1);
    const handleNextChar = () => {
        setChar(char === 0 ? 3 : char - 1);
        setDirection(-1);
    };
    const handlePrevChar = () => {
        setChar(char === 3 ? 0 : char + 1);
        setDirection(1);
    };
    const handleClick = (char:number) => {
        const audio = new Audio(chars[char].sound);
        audio.play();
    };
    const [diceHovered, setDiceHovered] = useState<number | null>(null)
    const [ move, setMove ] = useState<boolean>(true);
    useEffect(() => {
        const change = setInterval(() => setMove(set => !set), 1000);
        return () => clearInterval(change);
    }, [move]);
    useEffect(() => {
        chars_gif.forEach((src) => {
            const img = new Image();
            img.src = src;
        });
    }, []);

    return (
    <div className='w-screen pb-20 flex flex-col justify-start items-center bg-[var(--slate-700)]'>
        <div className="h-15 w-screen mb-20">
            <img src="transition-6.svg" className="object-cover h-full w-full" alt="transition_frame_6"/>
        </div>
        <div className='flex flex-col gap-4 justify-start items-center mb-8'>
            <h3 className='w-[80vw] md:w-[60vw] lg:w-[40vw] text-center text-h4'><span className='text-[var(--yellow-100)]'>CHOOSE YOUR FROG</span> AND START THE ADVENTURE!</h3>
            <div className='flex gap-5 items-center justify-center'>
                {Array(8).fill(null).map((_, i : number) => (
                    <div key={i}>
                        <MovingIcon size={5} icon="big_chevron_down" axis="y"/>
                    </div>
                ))}
            </div>
        </div>
        <div className='grid grid-cols-1 grid-rows-[auto_auto] md:grid-cols-2 md:grid-row-1 gap-2 sm:gap-5 w-full px-[3vw] md:px-[5vw] lg:px-[12vw] xl:px-[15vw] 2xl:px-[20vw]'>
            <div className={`relative flex w-full h-auto min-h-[320px] items-center justify-center overflow-hidden bg-[var(--slate-800)] ${border_type("in")}`}>
                <motion.img
                src={chars[char].gif}
                initial={{x: direction > 0 ? 200 : -200, opacity: 0}}
                animate={{x: 0, opacity: 1}}
                exit={{x: direction > 0 ? -200 : 200, opacity: 0}}
                custom={direction}
                key={chars[char].name}
                onClick={() => handleClick(char)}
                className='w-full h-full object-cover absolute top-0 left-0'
                transition={{duration: 0.12, ease: [.15,.18,.13,1]}}
                alt={`die_in_the_dungeon_char_gif_${chars[char].name}`}
                />
            </div>
            <div className='grid grid-cols-1 grid-rows-[auto_auto] gap-2 sm:gap-5'>
                <div className={`flex flex-col gap-2 justify-start items-start bg-[var(--slate-800)] h-fit w-full ${border_type("in")}`}>
                    <div className='flex justify-between items-center w-full pt-2 pb-1 sm:pt-5 sm:pb-3 px-5'>
                        <h3 className='text-h5 2xl:text-h4'>{chars[char].name}</h3>
                        <Badge color="green" text={chars[char].hp} img="/big-heart-white.svg"/>
                    </div>
                    <div className='flex flex-col gap-0 items-start justify-start w-full py-2 sm:py-3 px-5 bg-[var(--slate-700)]'>
                        <p className='text-[var(--slate-50)] text-base xl:text-xl'>Starting dice:</p>
                        <div className='flex items-end justify-between w-full'>
                            {chars[char].dice.map((img, i: number) => (
                                <div
                                className='relative'
                                key={i}
                                onMouseEnter={() => setDiceHovered(i)}
                                onMouseLeave={() => setDiceHovered(null)}
                                >
                                    <motion.img
                                    src={img}
                                    className='h-16 w-12 object-cover'
                                    whileHover={{y: -4}}
                                    transition={{duration: 0.16, ease: [.15,.18,.13,1]}}
                                    alt="die_in_the_dungeon_dice_image"
                                    />
                                    {diceHovered === i && <p key={i} className='text-white text-sm absolute -top-7 left-1/2 -translate-x-1/2 mx-auto px-3 py-0.5 bg-[var(--slate-950)] rounded-full whitespace-nowrap'>{chars[char].dice_description[i]}</p>}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <div className={`flex flex-col p-5 gap-3 justify-start items-start bg-[var(--slate-600)] h-fit w-full ${border_type("out")}`}>
                    <div className='flex flex-col sm:flex-row md:flex-col lg:flex-row gap-3 items-center justify-center w-full'>
                        <div className="w-full lg:flex-1" onClick={handleNextChar}>
                            <MainButton color='slate' left_img="/arrow-left.svg" text="Previous Character" type="fill"/>
                        </div>
                        <div className="w-full lg:flex-1" onClick={handlePrevChar}>
                            <MainButton color='slate' right_img="/arrow-right.svg" text="Next Character" type="fill"/>
                        </div>
                    </div>
                    <div className='w-full'>
                        <MainButton text="Start the adventure" color='yellow' left_img="/steam.svg" link="https://store.steampowered.com/app/2026820/Die_in_the_Dungeon/" type="fill"/>
                    </div>
                </div>
            </div>
        </div>
    </div>
    )
}