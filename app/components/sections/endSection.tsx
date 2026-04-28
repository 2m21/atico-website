import MainButton from "../buttons/mainButton"

export default function EndSection() {

    return (
        <div className="relative h-screen w-screen flex top-0">
            <div className="relative flex flex-col gap-4 items-center justify-center h-full w-full">
                <h4 className="w-[50%] z-10 text-center text-h4 xl:text-h3">DIE IN THE DUNGEON <span className="text-[var(--yellow-100)]">AVAILABLE NOW</span> ON STEAM!</h4>
                <span className="z-10"><MainButton text="Get on Steam" color='yellow' left_img="/steam.svg" link="https://store.steampowered.com/app/2026820/Die_in_the_Dungeon/"/></span>
                <span className="z-9 h-full w-full bg-black opacity-25 absolute top-0 left-0"></span>
            </div>
            <img className="absolute h-full w-full object-cover" src="https://sb1vyq0qdx.ufs.sh/f/r6ImCN0Io8R95UnQ1r6YKkuU0vQJZHmX8bipzRrO5ta9oNyD" alt="die_in_the_dungeon_artwork"/>
        </div>
    )
}