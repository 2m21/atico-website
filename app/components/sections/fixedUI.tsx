import MainButton from "../buttons/mainButton"

export default function FixedUI() {
    
    return(
        <div className="hidden sm:flex z-999 fixed bottom-0 right-0 gap-2 w-fit h-fit items-end justify-end p-4">
            <MainButton color='slate' left_img="/discord.svg" link="https://discord.com/invite/die-in-the-dungeon-829107672912494613"/>
            <MainButton color='slate' left_img="/youtube.svg" link="https://www.youtube.com/@dieinthedungeon"/>
            <MainButton color='slate' left_img="/bluesky.svg" link="https://bsky.app/profile/dieinthedungeon.bsky.social"/>
            <MainButton color='slate' left_img="/x.svg" link="https://x.com/dieinthedungeon"/>
            <MainButton color='slate' left_img="/instagram.svg" link="https://www.instagram.com/dieinthedungeon/"/>
            <MainButton color='slate' left_img="/tiktok.svg" link="https://www.tiktok.com/@dieinthedungeon/"/>
        </div>
    )
}