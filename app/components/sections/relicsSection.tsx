export default function RelicsSection() {

    return(
        <div className="h-[120vh] w-screen flex flex-col justify-between items-center bg-[var(--orange-200)] overflow-hidden">
            <div className="h-15 w-screen">
                <img src="transition-5.svg" className="object-cover h-full w-full"/>
            </div>
            <div className="w-screen flex flex-col gap-4">
                <div id="relics-bar" className="flex w-screen">
                    <ul className="flex gap-4 items-center pl-4">
                        {Array(20).fill(null).map((_, i : number) => <li className="h-16 w-16" key={i}><img src={`/relics/relics-icon-${i + 1}.png`}/></li>)}
                    </ul>
                    <ul aria-hidden className="flex gap-4 items-center pl-4">
                        {Array(20).fill(null).map((_, i : number) => <li className="h-16 w-16" key={i}><img src={`/relics/relics-icon-${i + 1}.png`}/></li>)}
                    </ul>
                </div>
                <div id="relics-bar-inverse" className="flex w-screen justify-end">
                    <ul className="flex gap-4 items-center pl-4">
                        {Array(20).fill(null).map((_, i : number) => <li className="h-16 w-16" key={i}><img src={`/relics/relics-icon-${i + 30}.png`}/></li>)}
                    </ul>
                    <ul aria-hidden className="flex gap-4 items-center pl-4">
                        {Array(20).fill(null).map((_, i : number) => <li className="h-16 w-16" key={i}><img src={`/relics/relics-icon-${i + 30}.png`}/></li>)}
                    </ul>
                </div>
            </div>
            <div className='flex flex-col gap-6 justify-start items-center'>
                <div className="flex flex-col gap-2 justify-start items-center">
                    <h2 className='w-[60vw] lg:w-[40vw] xl:w-[35vw]  text-center'><span className='text-[var(--yellow-100)]'>DISCOVER POWERFUL SYNERGIES</span> BY CHOOSING FROM A MYRIAD OF +100 DIFFERENT RELICS.</h2>
                    <p className="normal-text text-center w-[60vw] lg:w-[40vw] xl:w-[35vw]">Stack their powers and use them to boost your dice and board slots, multiplying the power of your combinations and becoming unstoppable. </p>
                </div>
            </div>
            <div className="w-screen flex flex-col gap-4">
                <div id="relics-bar" className="flex w-screen">
                    <ul className="flex gap-4 items-center pl-4">
                        {Array(20).fill(null).map((_, i : number) => <li className="h-16 w-16" key={i}><img src={`/relics/relics-icon-${i + 20}.png`}/></li>)}
                    </ul>
                    <ul aria-hidden className="flex gap-4 items-center pl-4">
                        {Array(20).fill(null).map((_, i : number) => <li className="h-16 w-16" key={i}><img src={`/relics/relics-icon-${i + 20}.png`}/></li>)}
                    </ul>
                </div>
                <div id="relics-bar-inverse" className="flex w-screen justify-end">
                    <ul className="flex gap-4 items-center pl-4">
                        {Array(20).fill(null).map((_, i : number) => <li className="h-16 w-16" key={i}><img src={`/relics/relics-icon-${i + 50}.png`}/></li>)}
                    </ul>
                    <ul aria-hidden className="flex gap-4 items-center pl-4">
                        {Array(20).fill(null).map((_, i : number) => <li className="h-16 w-16" key={i}><img src={`/relics/relics-icon-${i + 50}.png`}/></li>)}
                    </ul>
                </div>
            </div>
            <div className="h-15 w-screen">
                <img src="transition-5.svg" className="object-cover h-full w-full rotate-180"/>
            </div>
        </div>
    )
}