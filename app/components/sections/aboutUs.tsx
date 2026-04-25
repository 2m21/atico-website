'use client'
import Badge from "../badges/badge"
import MainButton from "../buttons/mainButton"
import MovingIcon from "../extra/movingIcon";
import { useState, useEffect } from 'react'

const border_type = (type: "out" | "in") => {
    if(type === "in") {
        return "border-3 border-b-[#91AC5D] border-r-[#91AC5D] border-t-[#2E391B] border-l-[#2E391B]"
    } else if (type === "out") {
        return "border-3 border-b-[#2E391B] border-r-[#2E391B] border-t-[#91AC5D] border-l-[#91AC5D]"
    }
};

export default function AboutUs() {

    const [isMouseIn, setIsMouseIn] = useState<boolean>(false);
    const [isClicked, setIsClicked] = useState<boolean>(false);
    useEffect(() => {
        const timer = setTimeout(() => {
            setIsClicked(false);
        }, 1500)
        return () => {
            clearTimeout(timer);
        }
    }, [isClicked]);
    const handleClick = () => {
        setIsClicked(true);
        navigator.clipboard.writeText("hello@atico.games");
    };

    return(
        <div className="flex flex-col items-center justify-between bg-[#677a40] px-[3vw] sm:px-[15vw] md:px-[20vw] lg:px-[26vw] py-[10vh]">
            <div className={`grid grid-cols-1 grid-rows-[auto_auto_auto] bg-[#576936] ${border_type("in")}`}>
                <div className="flex items-center justify-between p-5">
                    <h6 className="text-h6 2xl:text-h5">Hi and welcome!</h6>
                    <Badge color="slate" text="ABOUT US"/>
                </div>
                <div className="flex flex-col w-full gap-10 p-5">
                    <div className="flex gap-6 w-full items-center">
                        <MovingIcon size={5} icon="big_arrow_right" axis="x"/>
                        <h5 className="flex-1 text-h5">We are <span className="text-[var(--yellow-100)]">Gabriel & Álvaro,</span> the founders of Atico, a videogame studio based in Madrid, Spain.</h5>
                    </div>
                    <div className="flex gap-6 w-full items-center">
                        <MovingIcon size={5} icon="big_arrow_right" axis="x" delay={0.2}/>
                        <h5 className="flex-1 text-h5">The studio was founded in 2023 and, for the last couple of years, we have focused on the development of the roguelite game <span className="text-[var(--yellow-100)]">Die in the Dungeon.</span></h5>
                    </div>
                    <div className="flex gap-6 w-full items-center">
                        <MovingIcon size={5} icon="big_arrow_right" axis="x" delay={0.4}/>
                        <h5 className="flex-1 text-h5">Die in the Dungeon is now available on Steam, keep scrolling to learn more. If you want to contact us, feel free to write to 
                            <span
                            onClick={handleClick}
                            onMouseEnter={() => setIsMouseIn(true)}
                            onMouseLeave={() => setIsMouseIn(false)}
                            className="relative text-[var(--yellow-100)] hover:text-[var(--yellow-200)]"> hello@atico.games.
                            {isMouseIn && <p className='text-white text-sm absolute -top-7 left-1/2 -translate-x-1/2 mx-auto px-3 py-0.5 bg-[var(--slate-950)] rounded-full whitespace-nowrap'>{isClicked ? "Copied!" : "Click to copy"}</p>}
                            </span></h5>
                    </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 grid-rows-2 sm:grid-rows-1 gap-5 p-5 bg-[#445229]">
                    <div className="w-full">
                        <MainButton text="About Die in the Dungeon" color='yellow' left_img="/main-char-face.png" link="#die-in-the-dungeon" type="fill" link_mode="same_page"/>
                    </div>
                    <div className="w-full">
                        <MainButton text="Check the game on Steam" color='slate' left_img="/steam.svg" link="https://store.steampowered.com/app/2026820/Die_in_the_Dungeon/" type="fill"/>
                    </div>
                </div>
            </div>
        </div>
    )
}