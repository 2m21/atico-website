const border_type = (type: "out" | "in") => {
    if(type === "in") {
        return "border-3 border-b-[var(--slate-500)] border-r-[var(--slate-500)] border-t-[var(--slate-900)] border-l-[var(--slate-900)]"
    } else if (type === "out") {
        return "border-3 border-b-[var(--slate-900)] border-r-[var(--slate-900)] border-t-[var(--slate-500)] border-l-[var(--slate-500)]"
    }
};

interface props {
        color: "slate" | "yellow",
        review_title: string,
        review_time: string,
        review_author: string,
    };

export default function ReviewCard({color, review_title, review_time, review_author}: props) {

    return (
        <div className={`flex flex-col h-full gap-4 justify-between items-start bg-[var(--slate-700)] ${border_type("in")}`}>
            <p className='p-3 text-[var(--slate-50)] text-lg 2xl:text-xl line-clamp-3'>{review_title}</p>
            <div className='flex gap-3 px-3 py-5 w-full bg-[var(--slate-800)]'>
                <img src="/icon-thumb.svg" className="h-5" alt="thumbs_up"/>
                <p className="text-[var(--slate-50)] line-clamp-1"><span className='text-[var(--yellow-100)]'>{review_author}</span>, {review_time} hours played</p>
            </div>
        </div>
    )
}