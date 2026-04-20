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
        <div className="bg-[var(--slate-800)] h-fit flex flex-col gap-5 py-20 items-center justify-center px-[clamp(80px,12vw,240px)]">
            <video autoPlay muted loop
            className={`h-full w-full object-cover ${border_type("in")}`}>
                <source src="https://sb1vyq0qdx.ufs.sh/f/r6ImCN0Io8R9K9rjnnoCW9JguT0x35vFeZtPUD8yMqz67cBn" type="video/mp4"/>
            </video>
            <div className={`grid grid-cols-1 lg:grid-cols-[2fr_1fr] grid-rows-[auto_auto] lg:grid-rows-1 gap-5 p-5 w-full bg-[var(--slate-900)] ${border_type("in")}`}>
                <div className="flex flex-col gap-5">
                    <div className="relative flex items-start justify-start lg:flex-1 min-h-[50px]">
                        <img src="/DITD_Logo.png" className="absolute top-0 left-0 h-full w-auto"/>
                    </div>
                    <h5>Die in the Dungeon is a <span className="text-[var(--yellow-100)]">deck-building, turn-based roguelite game</span> where your deck is not made out of cards, but DICE!</h5>
                    <div className="flex gap-5">
                        <p className="text-white flex-1">In Die in the Dungeon, each dice represents a different action, from basic ones like attacking or healing to boosting other dice or copying their abilities.</p>
                        <p className="text-white flex-1">Improve the quality of your dice, combine them and acquire powerful relics to defeat the monsters that dwell in the dungeon! Find great synergies by combining dice with unique abilities to create powerful and bizarre decks!</p>
                </div>
            </div>
            <div className="flex flex-col items-start justify-start gap-5 w-full">
                <div className="flex lg:flex-col gap-2 w-full">
                    <div className={`flex flex-col lg:flex-row gap-4 px-4 py-3 items-center justify-start w-full bg-[var(--slate-800)] ${border_type("out")}`}>
                        <img className="h-10" src="heart-icon.svg"/>
                        <h6>92% Positive Score</h6>
                    </div>
                    <div className={`flex flex-col lg:flex-row gap-4 px-4 py-3 items-center justify-start w-full bg-[var(--slate-800)] ${border_type("out")}`}>
                        <img className="h-10" src="eyes-icon.svg"/>
                        <h6>+130.000 Downloads</h6>
                    </div>
                    <div className={`flex flex-col lg:flex-row gap-4 px-4 py-3 items-center justify-start w-full bg-[var(--slate-800)] ${border_type("out")}`}>
                        <img className="h-10" src="thunder-icon.svg"/>
                        <h6>+2.800 Players Peak</h6>
                    </div>
                </div>
                <p className="text-[var(--slate-200)]">Data retrieved from Steam</p>
                <div className="w-full">
                    <MainButton color="yellow" img="/steam.svg" text="GET ON STEAM" type="fill"/>
                </div>
            </div>
        </div>
        </div>
    )
}