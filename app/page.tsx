import Header from "./components/Header";
import Hero from "./components/Hero";
import TextTrail from "./components/TextTrail";
import BentoGrid from "./components/BentoGrid";
import IndustrialCTA from "./components/IndustrialCTA";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="bg-black overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <TextTrail />
        <BentoGrid />
        <IndustrialCTA />
      </main>
      <Footer />
    </div>
  );
}
