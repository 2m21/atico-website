import MainButton from "../buttons/mainButton"
import ContactButton from "../buttons/contactButton"

export default function Header() {
    return(
        <div className="fixed top-0 left-0 z-999 w-screen px-4 pt-9 h-[12vh] flex items-center justify-center">
            <div className="flex w-full justify-between items-start h-full">
                <img src="/atico-logo.png" className="h-12" alt="atico_logo"/>
                <div className="flex gap-2 h-full items-center justify-center">
                    <div className="hidden md:flex"><ContactButton img="/email-icon-black.svg" color='slate' text="hello@atico.games"/></div>
                    <MainButton text="Die in the Dungeon" color='yellow' left_img="/main-char-face.png" link="https://store.steampowered.com/app/2026820/Die_in_the_Dungeon/" type="fit"/>
                </div>
            </div>
        </div>
    )
}