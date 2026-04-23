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
import BoardGame from "./components/sections/boardGame";
import FixedButton from "./components/sections/fixedButton";

export default function Home() {
  return (
    <div className="flex flex-col min-h-[200vh]">
      <main className="relative flex flex-col gap-0 z-1">
        <Header/>
        <FixedUI/>
        <FixedButton link="https://www.kickstarter.com/projects/roomizgames/die-in-the-dungeon-the-board-game" title="DIE IN THE DUNGEON:" subtitle="THE BOARD GAME"/>
        <Hero/>
        <AboutUs/>
        <AutoScrollBar/>
        <DieInTheDungeon/>
        <Explore/>
        <RelicsSection/>
        <DiceSection/>
        <CharSelection/>
        <Reviews/>
        <BoardGame/>
        <EndSection/>
        <Footer/>
      </main>
    </div>
  );
}
