const border_type = (type: "out" | "in") => {
    if(type === "in") {
        return "border-3 border-b-[var(--slate-500)] border-r-[var(--slate-500)] border-t-[var(--slate-900)] border-l-[var(--slate-900)]"
    } else if (type === "out") {
        return "border-3 border-b-[var(--slate-900)] border-r-[var(--slate-900)] border-t-[var(--slate-500)] border-l-[var(--slate-500)]"
    }
};

export default function DiceSection() {
    return(
        <div className="w-screen py-20 gap-10 flex flex-col justify-start items-center bg-[var(--slate-600)]">
            <div className='flex flex-col gap-6 justify-start items-center'>
                <img src="/dice_roll_colors.gif" className="h-14 md:h-16 xl:h-18" alt="dice_roll_colors"/>
                <div className="flex flex-col gap-4 justify-start items-center w-[90vw] md:w-[60vw] xl:w-[45vw] 2xl:w-[35vw]">
                    <h2 className='text-center text-h4'><span className='text-[var(--yellow-100)]'>CRAFT YOUR DECK</span> FROM AN EVER-GROWING COLLECTION OF DICE</h2>
                    <p className="normal-text text-center text-[18px] 2xl:text-[22px]">Every dice has its purpose, combine and upgrade them to push your powers to the max!</p>
                </div>
            </div>
            <div className="flex items-center justify-center gap-6 w-screen">
                <video autoPlay muted loop playsInline className={`h-auto w-[90vw] sm:w-[80vw] lg:w-[60vw] object-cover ${border_type("in")}`}>
                    <source src="https://sb1vyq0qdx.ufs.sh/f/r6ImCN0Io8R9frmNGSQRSQNvItq2ZbKp3LmBC8dhnyFVaEM7" type="video/mp4"/>
                </video>
            </div>
        </div>
    );
}