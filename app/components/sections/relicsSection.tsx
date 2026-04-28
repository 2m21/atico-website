export default function RelicsSection() {

    return(
        <div className="h-[105vh] xl:h-[120vh] w-screen flex flex-col justify-between items-center bg-[var(--orange-200)] overflow-hidden">
            <div className="h-15 w-screen">
                <img src="transition-5.svg" className="object-cover h-full w-full" alt="transition_image_5"/>
            </div>
            <div className="w-screen flex flex-col gap-5">
                <div id="relics-bar" className="flex w-screen">
                    <ul className="flex gap-5 items-center pl-5">
                        {Array(30).fill(null).map((_, i : number) => <li className="h-16 w-16 md:h-20 md:w-20" key={i}><img src={`/relics/relics-icon-${i + 1}.png`} alt={`die_in_the_dungeon_relic_${i + 1}`}/></li>)}
                    </ul>
                    <ul aria-hidden className="flex gap-5 items-center pl-5">
                        {Array(30).fill(null).map((_, i : number) => <li className="h-16 w-16 md:h-20 md:w-20" key={i}><img src={`/relics/relics-icon-${i + 1}.png`} alt={`die_in_the_dungeon_relic_${i + 1}`}/></li>)}
                    </ul>
                </div>
                <div id="relics-bar-inverse" className="flex w-screen justify-end">
                    <ul className="flex gap-5 items-center pl-5">
                        {Array(30).fill(null).map((_, i : number) => <li className="h-16 w-16 md:h-20 md:w-20" key={i}><img src={`/relics/relics-icon-${i + 30}.png`} alt={`die_in_the_dungeon_relic_${i + 30}`}/></li>)}
                    </ul>
                    <ul aria-hidden className="flex gap-5 items-center pl-5">
                        {Array(30).fill(null).map((_, i : number) => <li className="h-16 w-16 md:h-20 md:w-20" key={i}><img src={`/relics/relics-icon-${i + 30}.png`} alt={`die_in_the_dungeon_relic_${i + 30}`}/></li>)}
                    </ul>
                </div>
            </div>
            <div className="flex flex-col gap-4 justify-start items-center py-12 w-[90vw] md:w-[75vw] xl:w-[60vw] 2xl:w-[50vw]">
                <h2 className='text-center text-h4'><span className='text-[var(--yellow-100)]'>DISCOVER POWERFUL SYNERGIES</span> BY CHOOSING FROM A MYRIAD OF +100 DIFFERENT RELICS.</h2>
                <p className="normal-text text-center text-[18px] 2xl:text-[22px]">Stack their powers and use them to boost your dice and board slots, multiplying the power of your combinations and becoming unstoppable. </p>
            </div>
            <div className="w-screen flex flex-col gap-5">
                <div id="relics-bar" className="flex w-screen">
                    <ul className="flex gap-5 items-center pl-5">
                        {Array(30).fill(null).map((_, i : number) => <li className="h-16 w-16 md:h-20 md:w-20" key={i}><img src={`/relics/relics-icon-${i + 20}.png`} alt={`die_in_the_dungeon_relic_${i + 20}`}/></li>)}
                    </ul>
                    <ul aria-hidden className="flex gap-5 items-center pl-5">
                        {Array(30).fill(null).map((_, i : number) => <li className="h-16 w-16 md:h-20 md:w-20" key={i}><img src={`/relics/relics-icon-${i + 20}.png`} alt={`die_in_the_dungeon_relic_${i + 20}`}/></li>)}
                    </ul>
                </div>
                <div id="relics-bar-inverse" className="flex w-screen justify-end">
                    <ul className="flex gap-5 items-center pl-5">
                        {Array(30).fill(null).map((_, i : number) => <li className="h-16 w-16 md:h-20 md:w-20" key={i}><img src={`/relics/relics-icon-${i + 42}.png`} alt={`die_in_the_dungeon_relic_${i + 42}`}/></li>)}
                    </ul>
                    <ul aria-hidden className="flex gap-5 items-center pl-5">
                        {Array(30).fill(null).map((_, i : number) => <li className="h-16 w-16 md:h-20 md:w-20" key={i}><img src={`/relics/relics-icon-${i + 42}.png`} alt={`die_in_the_dungeon_relic_${i + 42}`}/></li>)}
                    </ul>
                </div>
            </div>
            <div className="h-15 w-screen">
                <img src="transition-5.svg" className="object-cover h-full w-full rotate-180" alt="transition_image_5"/>
            </div>
        </div>
    )
}