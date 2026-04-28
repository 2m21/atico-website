'use client'
import MainButton from "../buttons/mainButton";
import { useState, useEffect } from 'react'

const border_type = (type: "out" | "in") => {
    if(type === "in") {
        return "border-3 border-b-[var(--slate-500)] border-r-[var(--slate-500)] border-t-[var(--slate-900)] border-l-[var(--slate-900)]"
    } else if (type === "out") {
        return "border-3 border-b-[var(--slate-900)] border-r-[var(--slate-900)] border-t-[var(--slate-500)] border-l-[var(--slate-500)]"
    }
};

export default function Footer() {
    
    const [isMouseIn, setIsMouseIn] = useState<boolean>(false);
    const [isClicked, setIsClicked] = useState<boolean>(false);
    const handleClick = () => {
        setIsClicked(true);
        navigator.clipboard.writeText("hello@atico.games");
    };
    useEffect(() => {
        const timer = setTimeout(() => {
            setIsClicked(false);
        }, 1500)
        return () => {
            clearTimeout(timer);
        }
    }, [isClicked]);

    return(
        <div className="bg-[var(--slate-800)] w-screen z-1000 grid grid-cols-1 grid-rows-[auto_auto] gap-5 p-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[3fr_2fr] grid-rows-[auto_auto] md:grid-rows-1 gap-5">
                <div className={`flex justify-between items-end p-5 w-full bg-[var(--slate-900)] ${border_type("in")}`}>
                    <img src="/atico-logo.png" className="w-25" alt="atico_logo"/>
                    <h5 className="text-h6 xl:text-h5">© 2026 Atico Games SL</h5>
                </div>
                <div className={`grid grid-cols-1 grid-rows-[auto_auto] p-5 gap-5 w-full bg-[var(--slate-900)] ${border_type("in")}`}>
                    <div className="grid grid-cols-1 md:grid-cols-2 grid-rows-2 md:grid-rows-1 gap-5">
                        <MainButton color="slate" text="DIE IN THE DUNGEON: THE BOARD GAME" type="fill" link="https://www.kickstarter.com/projects/roomizgames/die-in-the-dungeon-the-board-game"/>
                        <div
                        onClick={handleClick}
                        onMouseEnter={() => setIsMouseIn(true)}
                        onMouseLeave={() => setIsMouseIn(false)}
                        className="relative"
                        >
                            <MainButton color="slate" text="CONTACT US: HELLO@ATICO.GAMES" type="fill"/>
                            {isMouseIn && <p className='text-white text-sm absolute -top-8 left-1/2 -translate-x-1/2 mx-auto px-3 py-0.5 bg-[var(--slate-950)] rounded-full whitespace-nowrap'>{isClicked ? "Copied!" : "Click to copy"}</p>}
                        </div>
                    </div>
                    <MainButton color="yellow" left_img="/steam.svg" text="DIE IN THE DUNGEON" type="fill" link="https://store.steampowered.com/app/2026820/Die_in_the_Dungeon/"/>
                </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-[2fr_1fr] grid-rows-[auto_auto] md:grid-rows-1 gap-5">
                <div className={`flex justify-center sm:justify-start items-center flex-wrap p-5 gap-5 w-full bg-[var(--slate-900)] ${border_type("in")}`}>
                    <MainButton color="slate" text="DISCORD" left_img="/discord.svg" type="fill" link="https://discord.com/invite/die-in-the-dungeon-829107672912494613"/>
                    <MainButton color="slate" text="YOUTUBE" left_img="/youtube.svg" type="fill" link="https://www.youtube.com/@dieinthedungeon"/>
                    <MainButton color="slate" text="BLUESKY" left_img="/bluesky.svg" type="fill" link="https://bsky.app/profile/dieinthedungeon.bsky.social"/>
                    <MainButton color="slate" text="X (FORMERLY TWITTER)" left_img="/x.svg" type="fill" link="https://x.com/dieinthedungeon"/>
                    <MainButton color="slate" text="INSTAGRAM" left_img="/instagram.svg" type="fill" link="https://www.instagram.com/dieinthedungeon/"/>
                    <MainButton color="slate" text="TIKTOK" left_img="/tiktok.svg" type="fill" link="https://www.tiktok.com/@dieinthedungeon/"/>
                </div>
                <div className={`flex flex-col justify-center items-center sm:items-end p-5 gap-2 w-full bg-[var(--slate-900)] ${border_type("in")}`}>
                    <a href="https://marcos-moreno.dev/" target="_blank">
                        <p className="normal-text text-center sm:text-right text-base xl:text-xl">Website made by Marcos with 🐸</p>
                    </a>
                    <p className="normal-text text-center sm:text-right text-base xl:text-xl">This site uses only strictly necessary cookies</p>
                </div>
            </div>
        </div>
    )
}