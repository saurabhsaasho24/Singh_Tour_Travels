import Image from "next/image";
import HeroSection from "../components/HeroSection";
import DiscoverSection from "../components/DiscoverSection ";
import AboutSection from "../components/AboutSection";

export default function Home() {
  console.log({ HeroSection });
  return (
    <div className="font-sans min-h-screen ">
      <HeroSection />
      <DiscoverSection />
      <AboutSection />
    </div>
  );
}
