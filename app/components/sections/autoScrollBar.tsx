const text :string[] = ["NOW AVAILABLE ON STEAM", "DIE IN THE DUNGEON"];
const select_text = (n :number) => {
    if(n === 0 || n === 2 || n === 4 || n === 6 || n === 8 || n === 10) {
        return text[0];
    } else {
        return text[1];
    }
};
const select_text_color = (n :number) => {
    if(n === 0) {
        return "text-[var(--slate-500)]";
    } else {
        return "text-[var(--slate-800)]";
    }
};

export default function AutoScrollBar() {
    return(
        <div className="w-screen py-0.5 bg-[var(--slate-50)] sticky top-0 border-b z-998 overflow-hidden">
            <div id="auto-scroll-bar" className="flex items-center w-screen">
                <ul className="flex items-center w-fit">
                    {Array(10).fill(null).map((_, i : number) => (
                        <li className={`flex whitespace-nowrap pr-12 text-base 2xl:text-lg ${select_text_color(text.indexOf(select_text(i)))}`} key={i}>{select_text(i)}</li>                        
                    ))}
                </ul>
                <ul className="flex items-center w-fit" aria-hidden>
                    {Array(10).fill(null).map((_, i : number) => (
                        <li className="flex items-center w-fit" key={i}>
                            <p className={`flex whitespace-nowrap pr-12 text-base 2xl:text-lg ${select_text_color(text.indexOf(select_text(i)))}`}>{select_text(i)}</p>
                        </li>
                    ))}
                </ul>
            </div>
            
        </div>
    )
}