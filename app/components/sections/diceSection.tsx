const border_type = (type: "out" | "in") => {
    if(type === "in") {
        return "border-3 border-b-[var(--slate-500)] border-r-[var(--slate-500)] border-t-[var(--slate-900)] border-l-[var(--slate-900)]"
    } else if (type === "out") {
        return "border-3 border-b-[var(--slate-900)] border-r-[var(--slate-900)] border-t-[var(--slate-500)] border-l-[var(--slate-500)]"
    }
};

export default function DiceSection() {
    return(
        <div className="min-h-screen w-screen py-20 gap-10 flex flex-col justify-start items-center bg-[var(--slate-600)]">
            <div className='flex flex-col gap-6 justify-start items-center'>
                <img src="/dice-roll-shapes.gif" className="h-12"/>
                <div className="flex flex-col gap-2 justify-start items-center">
                    <h2 className='w-[60vw] lg:w-[40vw] text-center'><span className='text-[var(--yellow-100)]'>CRAFT YOUR DECK</span> FROM AN EVER-GROWING COLLECTION OF DICE</h2>
                    <p className="normal-text text-center w-[60vw] lg:w-[40vw]">Every dice has its purpose, combine and upgrade them to push your powers to the max!</p>
                </div>
            </div>
            <div className="flex items-center justify-center gap-6 w-screen">
                <video autoPlay muted loop playsInline className={`h-auto w-[90vw] sm:w-[80vw] lg:w-[60vw] object-cover ${border_type("in")}`}>
                    <source src="https://sb1vyq0qdx.ufs.sh/f/r6ImCN0Io8R9u8IQ1zXGBr2doCJb8DlZFxnpVmt5W1YjyNg9" type="video/mp4"/>
                </video>
            </div>
        </div>
    );
}