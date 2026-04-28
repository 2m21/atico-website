export default function Badge(props: any) {
    
    interface color_selector_props {
        id: string,
        color: string,
    };

    const color_selector = ({id, color}: color_selector_props) => {
        if(color === 'yellow') {
            if(id === "light") {
                return "bg-[var(--yellow-50)]"
            } else if(id === "medium") {
                return "bg-[var(--yellow-500)]"
            } else if(id === "dark") {
                return "bg-[var(--yellow-600)]"
            } else if(id === "darkest") {
                return "bg-[var(--yellow-900)]"
            } else 
                return "bg-[var(--yellow-200)]"
        } else if(color === 'green')  {
            if(id === "light") {
                return "bg-[var(--green-50)]"
            } else if(id === "medium") {
                return "bg-[var(--green-500)]"
            } else if(id === "dark") {
                return "bg-[var(--green-600)]"
            } else if(id === "darkest") {
                return "bg-[var(--green-900)]"
            } else 
                return "bg-[var(--green-100)]"
        } else if(color === 'slate') {
            if(id === "light") {
                return "bg-[var(--slate-50)]"
            } else if(id === "medium") {
                return "bg-[var(--slate-500)]"
            } else if(id === "dark") {
                return "bg-[var(--slate-600)]"
            } else if(id === "darkest") {
                return "bg-[var(--slate-900)]"
            } else 
                return "bg-[var(--slate-100)]"
        }
    };

    return(
    <div
    id="badge"
    className="flex items-center justify-center">
        <div id="badge-content" className="flex flex-col h-fit w-fit">
            <div className="flex w-full h-0.5 px-1">
                <div className={`w-full ${color_selector({id: "darkest", color: props.color})}`}></div>
            </div>
            <div className='flex w-full h-0.5 px-0.5'>
                {Array(3).fill(null).map((_, i : number) => (
                    <div
                    key={i}
                    className={`w-0.5 h-0.5 ${i === 1 ? "flex-1" : null} ${i === 0 ? color_selector({id: "darkest", color: props.color}) : null } ${i === 1 ? color_selector({id: "light", color: props.color}) : null } ${i === 2 ? color_selector({id: "darkest", color: props.color}) : null }`}></div>
                ))}
            </div>
            <div className="flex">
                {Array(2).fill(null).map((_, i : number) => (
                    <div
                    key={i}
                    className={`w-0.5 ${i === 0 ? color_selector({id: "darkest", color: props.color}) : null } ${i === 1 ? color_selector({id: "light", color: props.color}) : null }`}>
                    </div>
                ))}
                <div
                id="badge-center"
                className={`badge-text ${color_selector({id: "", color: props.color})}`}>
                    {props.img && <img src={props.img} className='h-5' alt="badge_image"/>}
                    {props.text && <p>{props.text}</p>}
                </div>
                {Array(2).fill(null).map((_, i : number) => (
                    <div
                    key={i}
                    className={`w-0.5 ${i === 0 ? color_selector({id: "dark", color: props.color}) : null } ${i === 1 ? color_selector({id: "darkest", color: props.color}) : null }`}></div>
                ))}
            </div>
            <div
            className="px-0.5 h-0.5 flex w-full">
                {Array(3).fill(null).map((_, i : number) => (
                    <div
                    key={i}
                    className={`w-0.5 h-0.5 ${i === 1 ? "flex-1" : null} ${i === 0 ? color_selector({id: "darkest", color: props.color}) : null } ${i === 1 ? color_selector({id: "dark", color: props.color}) : null } ${i === 2 ? color_selector({id: "darkest", color: props.color}) : null }`}>
                    </div>
                ))}
            </div>
            <div
            className="px-1 h-0.5 flex w-full">
                <div className={`w-full ${color_selector({id: "darkest", color: props.color})}`}></div>
            </div>
        </div>
    </div>
    )
}