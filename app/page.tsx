import Hero from "./components/sections/hero";
import Header from "./components/sections/header";
import FixedUI from "./components/sections/fixedUI";
import AboutUs from "./components/sections/aboutUs";
import DieInTheDungeon from "./components/sections/dieInTheDungeon";
import CharSelection from "./components/sections/charSelection";
import DiceSection from "./components/sections/diceSection";
import RelicsSection from "./components/sections/relicsSection";
import Explore from "./components/sections/explore";
import AutoScrollBar from "./components/sections/autoScrollBar";
import Reviews from "./components/sections/reviews";
import EndSection from "./components/sections/endSection";
import Footer from "./components/sections/footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-[200vh]">
      <main className="relative flex flex-col gap-0 z-1">
        <Header/>
        <FixedUI/>
        <Hero/>
        <AboutUs/>
        <AutoScrollBar/>
        <DieInTheDungeon/>
        <Explore/>
        <RelicsSection/>
        <DiceSection/>
        <CharSelection/>
        <Reviews/>
        <EndSection/>
        <Footer/>
      </main>
    </div>
  );
}
