import MainButton from "../buttons/mainButton"

export default function EndSection() {

    return (
        <div className="relative h-screen w-screen flex top-0">
            <div className="relative flex flex-col gap-4 items-center justify-center h-full w-full">
                <h4 className="w-[50%] z-10 text-center">DIE IN THE DUNGEON <span className="text-[var(--yellow-100)]">AVAILABLE NOW</span> ON STEAM!</h4>
                <span className="z-10"><MainButton text="Get on Steam" color='yellow' left_img="/steam.svg" link="https://store.steampowered.com/app/2026820/Die_in_the_Dungeon/"/></span>
                <span className="z-9 h-full w-full bg-black opacity-25 absolute top-0 left-0"></span>
            </div>
            <video autoPlay muted loop playsInline className="absolute h-full w-full object-cover">
                <source src="https://sb1vyq0qdx.ufs.sh/f/r6ImCN0Io8R9K9rjnnoCW9JguT0x35vFeZtPUD8yMqz67cBn" type="video/mp4"/>
            </video>
        </div>
    )
}