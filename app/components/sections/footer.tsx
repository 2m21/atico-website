export default function Footer() {
    return(
        <div className="bg-[var(--slate-900)] w-screen h-[15vh] z-1000 flex items-center justify-between gap-10 px-10">
            <h6 className="w-[20vw]">© 2026 Atico</h6>
            <img src="/atico-logo.png" className="h-16"/>
            <p className="normal-text w-[20vw]">This site uses only strictly necessary cookies.</p>
        </div>
    )
}