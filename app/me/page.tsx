import BackgroundEffect from "@/components/animations/BackgroundEffect";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/about-me/HeroSection";
import AboutSection from "@/components/about-me/AboutSection";
import ExperienceSection from "@/components/about-me/ExperienceSection";
import AchievementSection from "@/components/about-me/AchievementsSection";
import ContactSection from "@/components/about-me/ContactSection";
import ResearchSection from "@/components/about-me/ResearchSection";
import BlogSection from "@/components/about-me/BlogSection";
import Footer from "@/components/Footer";

export default function AboutMePage() {
  return (
    <main className="min-h-screen bg-[#101010] text-white">
      <Navbar/>
      <div className="relative isolate">
        <BackgroundEffect scope="container" />
        <HeroSection/>
      </div>
      <AboutSection/>
      <ExperienceSection/>
      <ResearchSection/>
      <AchievementSection/>
      <BlogSection/>
      <ContactSection/>
      <Footer/>
    </main>
  );
}


