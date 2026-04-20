import MainButton from "../buttons/mainButton"

export default function FixedUI() {
    
    return(
        <div className="flex z-999 fixed bottom-0 right-0 gap-2 w-fit h-[12vh] items-center justify-end p-4">
            <MainButton color='slate' img="/discord.svg" link="www.google.com"/>
            <MainButton color='slate' img="/x.svg" link="www.google.com"/>
            <MainButton color='slate' img="/instagram.svg" link="www.google.com"/>
            <MainButton color='slate' img="/youtube.svg" link="www.google.com"/>
        </div>
    )
}