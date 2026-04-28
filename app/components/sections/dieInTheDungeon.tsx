import MainButton from "../buttons/mainButton"

const border_type = (type: "out" | "in") => {
    if(type === "in") {
        return "border-3 border-b-[var(--slate-500)] border-r-[var(--slate-500)] border-t-[var(--slate-900)] border-l-[var(--slate-900)]"
    } else if (type === "out") {
        return "border-3 border-b-[var(--slate-900)] border-r-[var(--slate-900)] border-t-[var(--slate-500)] border-l-[var(--slate-500)]"
    }
};

export default function DieInTheDungeon() {

    return(
        <div id="die-in-the-dungeon" className="bg-[var(--slate-800)] h-fit flex flex-col gap-5 py-20 items-center justify-center px-[2vw] sm:px-[4vw] md:px-[6vw] lg:px-[12vw]">
            <a href="https://www.youtube.com/watch?v=w0FfIMFZqkc" target="_blank">
            <video autoPlay muted loop playsInline
            className={`h-full w-full object-cover ${border_type("in")}`}>
                <source src="https://sb1vyq0qdx.ufs.sh/f/r6ImCN0Io8R9K9rjnnoCW9JguT0x35vFeZtPUD8yMqz67cBn" type="video/mp4"/>
            </video>
            </a>
            <div className={`grid grid-cols-1 lg:grid-cols-[3fr_2fr] grid-rows-[auto_auto] lg:grid-rows-1 gap-5 p-5 w-full bg-[var(--slate-900)] ${border_type("in")}`}>
                <div className="flex flex-col gap-5">
                    <div className="relative flex items-start justify-start lg:flex-1 min-h-[50px]">
                        <img src="/DITD_Logo.png" className="absolute top-0 left-0 h-full w-auto" alt="die_in_the_dungeon_logo"/>
                    </div>
                    <h5 className="text-h5 2xl:text-h4">Die in the Dungeon is a <span className="text-[var(--yellow-100)]">deck-building, turn-based roguelite game</span> where your deck is not made out of cards, but DICE!</h5>
                    <div className="flex flex-col sm:flex-row gap-5">
                        <p className="text-[var(--slate-100)] flex-1 text-[18px] 2xl:text-xl">In Die in the Dungeon, each dice represents a different action, from basic ones like attacking or healing to boosting other dice or copying their abilities.</p>
                        <p className="text-[var(--slate-100)] flex-1 text-[18px] 2xl:text-xl">Improve the quality of your dice, combine them and acquire powerful relics to defeat the monsters that dwell in the dungeon! Find great synergies by combining dice with unique abilities to create powerful and bizarre decks!</p>
                </div>
            </div>
            <div className="flex flex-col items-start justify-between gap-5 w-full">
                <div className="grid grid-cols-1 grid-rows-3 sm:grid-cols-3 lg:grid-cols-1 sm:grid-rows-1 lg:grid-rows-3 gap-2 w-full">
                    <div className={`flex flex-row sm:flex-col lg:flex-row gap-4 px-4 py-3 items-center justify-start w-full bg-[var(--slate-800)] ${border_type("out")}`}>
                        <img className="h-10" src="heart-icon.svg" alt="heart_icon"/>
                        <h6 className="text-center md:text-left text-h6 2xl:text-h5">92% Positive Score</h6>
                    </div>
                    <div className={`flex flex-row sm:flex-col lg:flex-row gap-4 px-4 py-3 items-center justify-start w-full bg-[var(--slate-800)] ${border_type("out")}`}>
                        <img className="h-10" src="eyes-icon.svg" alt="eyes_icon"/>
                        <h6 className="text-center md:text-left text-h6 2xl:text-h5">130,000+ Downloads</h6>
                    </div>
                    <div className={`flex flex-row sm:flex-col lg:flex-row gap-4 px-4 py-3 items-center justify-start w-full bg-[var(--slate-800)] ${border_type("out")}`}>
                        <img className="h-10" src="thunder-icon.svg" alt="thunder_icon"/>
                        <h6 className="text-center md:text-left text-h6 2xl:text-h5">2,800+ Peak Concurrent Players</h6>
                    </div>
                </div>
                <p className="text-[var(--slate-200)] text-base xl:text-lg">Data retrieved from Steam</p>
                <div className="w-full">
                    <MainButton color="yellow" left_img="/steam.svg" text="GET ON STEAM" type="fill" link="https://store.steampowered.com/app/2026820/Die_in_the_Dungeon/"/>
                </div>
            </div>
        </div>
        </div>
    )
}