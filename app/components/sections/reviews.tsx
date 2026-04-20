import ReviewCard from "../cards/reviewCard"

interface review {
    author: string,
    time: string,
    title: string,
}

const review_data :review[] = [
    {author: "pigeon_has_a_life", time: "49.8", title: "Great game, really fun and you don't have to dedicate time to long play sessions in order to enjoy it:)"},
    {author: "ZombieHack", time: "220.6", title: "Been playing this since its itch days, really fun and challenging! Numbers go up, enemies go down; feels good!"},
    {author: "goldenmango", time: "46.9", title: "A absolute fantastic rougelike with beautiful pixel art and a fun gameplay loop."},
    {author: "nohistoryforpc", time: "5.7", title: "Goated game! much better than the version on itch. I had lots of fun. 200 damage in 1 attack"},
    {author: "On3SleepySheep", time: "60.7", title: "This game is fantastic. I've loved it since the prologue game. The mechanics are all super cool."},
    {author: "peppino spaghetti kitchen timer", time: "49.2", title: "Die in the dungeon gets you thinking with numbers, potential risks, and planning ahead."},
    {author: "WindexWasMyLife", time: "8.9", title: "Super addictive gameplay loop. Played for 4 hours and had no idea."},
    {author: "Xcaliber42", time: "5.5", title: "This game is AWESOME. This game has got great mechanics and is super addictive and fun."},
    {author: "CobraRoll", time: "15.5", title: "This is by far the most I have been invested in the early days of an early access roguelike."},
    {author: "Noctis", time: "72.9", title: "An amazing game,it's rare that a game makes me do math and I still enjoy it."},
    {author: "Kay", time: "25.0", title: "Fantastic game, well worth the cost. The biggest problem is you're going to want more."},
    {author: "imasheepkid", time: "590.5", title: "this game is so ♥♥♥♥♥♥♥ good. its easy to understand but its not too easy to beat."},
    {author: "Lvl. 1 girlfailure8008569", time: "24.2", title: "Very fun game if you're an 'ooo, number go up' kind of person."},
    {author: "M. C. Escher Colonoscopy", time: "41.2", title: "Ever since I played the Itch.io version, this game has had me by the balls. It is so fun and addictive."},
];

const border_type = (type: "out" | "in") => {
    if(type === "in") {
        return "border-3 border-b-[var(--slate-500)] border-r-[var(--slate-500)] border-t-[var(--slate-900)] border-l-[var(--slate-900)]"
    } else if (type === "out") {
        return "border-3 border-b-[var(--slate-900)] border-r-[var(--slate-900)] border-t-[var(--slate-500)] border-l-[var(--slate-500)]"
    }
};

export default function Reviews() {  

    return(
        <div className="relative flex flex-col gap-2 items-center justify-center bg-[var(--slate-700)]">
            <span className="absolute w-screen h-[15vh] bg-linear-to-b from-[var(--slate-700)] to-transparent top-0 left-0"></span>
            <span className="absolute w-screen h-[15vh] bg-linear-to-t from-[var(--slate-700)] to-transparent bottom-0 left-0"></span>
            <span className="absolute h-full w-[15vh] bg-linear-to-r from-[var(--slate-700)] to-transparent top-0 left-0"></span>
            <span className="absolute h-full w-[15vh] bg-linear-to-l from-[var(--slate-700)] to-transparent top-0 right-0"></span>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 grid-rows-2 gap-2 px-2 pt-2 w-screen h-[50vh]">
                <div className="w-full h-full">
                    <ReviewCard color="yellow" review_author={review_data[0].author} review_time={review_data[0].time} review_title={review_data[0].title}/>
                </div>
                <div className="w-full h-full">
                    <ReviewCard color="yellow" review_author={review_data[1].author} review_time={review_data[1].time} review_title={review_data[1].title}/>
                </div>
                <div className="w-full h-full hidden sm:block">
                    <ReviewCard color="yellow" review_author={review_data[2].author} review_time={review_data[2].time} review_title={review_data[2].title}/>
                </div>
                <div className="w-full h-full hidden sm:block">
                    <ReviewCard color="yellow" review_author={review_data[3].author} review_time={review_data[3].time} review_title={review_data[3].title}/>
                </div>
                <div className="w-full h-full hidden lg:block">
                    <ReviewCard color="yellow" review_author={review_data[4].author} review_time={review_data[4].time} review_title={review_data[4].title}/>
                </div>
                <div className="w-full h-full hidden lg:block">
                    <ReviewCard color="yellow" review_author={review_data[5].author} review_time={review_data[5].time} review_title={review_data[5].title}/>
                </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 grid-rows-1 gap-2 px-2 w-screen h-[25vh]">
                <div className="w-full h-full hidden lg:block">
                    <ReviewCard color="yellow" review_author={review_data[6].author} review_time={review_data[6].time} review_title={review_data[6].title}/>
                </div>
                <div className={`flex flex-col px-5 gap-2 w-full items-center justify-center bg-[var(--slate-600)] ${border_type("out")}`}>
                    <img src="/heart-icon.svg" className='h-12'/>
                    <h5 className="text-center"><span className="text-[var(--yellow-100)]">92% positive score</span>, over +1000 reviews on steam</h5>
                </div>
                <div className="w-full h-full hidden lg:block">
                    <ReviewCard color="yellow" review_author={review_data[7].author} review_time={review_data[7].time} review_title={review_data[7].title}/>
                </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 grid-rows-2 gap-2 px-2 pb-2 w-screen h-[50vh]">
                                <div className="w-full h-full">
                    <ReviewCard color="yellow" review_author={review_data[8].author} review_time={review_data[8].time} review_title={review_data[8].title}/>
                </div>
                <div className="w-full h-full">
                    <ReviewCard color="yellow" review_author={review_data[9].author} review_time={review_data[9].time} review_title={review_data[9].title}/>
                </div>
                <div className="w-full h-full hidden sm:block">
                    <ReviewCard color="yellow" review_author={review_data[10].author} review_time={review_data[10].time} review_title={review_data[10].title}/>
                </div>
                <div className="w-full h-full hidden sm:block">
                    <ReviewCard color="yellow" review_author={review_data[11].author} review_time={review_data[11].time} review_title={review_data[11].title}/>
                </div>
                <div className="w-full h-full hidden lg:block">
                    <ReviewCard color="yellow" review_author={review_data[12].author} review_time={review_data[12].time} review_title={review_data[12].title}/>
                </div>
                <div className="w-full h-full hidden lg:block">
                    <ReviewCard color="yellow" review_author={review_data[13].author} review_time={review_data[13].time} review_title={review_data[13].title}/>
                </div>
            </div>
        </div>
    )
}